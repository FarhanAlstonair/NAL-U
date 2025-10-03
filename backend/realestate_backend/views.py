from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from django.http import HttpResponse, Http404
from django.db.models import Q
from .models import Listing, PropertyDocument, PropertyImage, PropertyVideo, BiddingSession, Bid
from .serializers import (
    ListingSerializer, 
    ListingCreateSerializer, 
    PropertyDocumentSerializer,
    UserSerializer
)

class ListingListCreateView(generics.ListCreateAPIView):
    permission_classes = []
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return ListingCreateSerializer
        return ListingSerializer
    
    def get_queryset(self):
        return Listing.objects.all().order_by('-created_at')
    
    def perform_create(self, serializer):
        # For now, use first user or create a default user
        from .models import User
        user = User.objects.first()
        if user:
            serializer.save(listed_by=user)
        else:
            serializer.save()

class ListingDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ListingSerializer
    permission_classes = []
    
    def get_queryset(self):
        return Listing.objects.all()
    
    def destroy(self, request, *args, **kwargs):
        """Custom delete method that bypasses model relationships"""
        try:
            from django.db import connection
            listing_id = kwargs.get('pk')
            
            with connection.cursor() as cursor:
                # Delete related images first
                cursor.execute(
                    "DELETE FROM realestate_backend_propertyimage WHERE listing_id = %s", 
                    [listing_id]
                )
                
                # Delete related videos
                cursor.execute(
                    "DELETE FROM realestate_backend_propertyvideo WHERE listing_id = %s", 
                    [listing_id]
                )
                
                # Delete related documents
                cursor.execute(
                    "DELETE FROM realestate_backend_propertydocument WHERE listing_id = %s", 
                    [listing_id]
                )
                
                # Delete the main listing
                cursor.execute(
                    "DELETE FROM realestate_backend_listing WHERE id = %s", 
                    [listing_id]
                )
                
                if cursor.rowcount == 0:
                    return Response(
                        {'error': 'Property not found'}, 
                        status=status.HTTP_404_NOT_FOUND
                    )
            
            return Response(
                {'success': True, 'message': f'Property {listing_id} deleted successfully'}, 
                status=status.HTTP_200_OK
            )
            
        except Exception as e:
            return Response(
                {'error': f'Failed to delete property: {str(e)}'}, 
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

class DocumentListView(generics.ListAPIView):
    serializer_class = PropertyDocumentSerializer
    permission_classes = []
    
    def get_queryset(self):
        queryset = PropertyDocument.objects.all().select_related('listing').order_by('-uploaded_at')
        
        # Filter by listing ID
        listing_id = self.request.query_params.get('listing')
        if listing_id:
            queryset = queryset.filter(listing_id=listing_id)
        
        # Filter by document type
        doc_type = self.request.query_params.get('type')
        if doc_type and doc_type != 'all':
            queryset = queryset.filter(document_type=doc_type)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter and status_filter != 'all':
            queryset = queryset.filter(status=status_filter)
        
        # Search functionality
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(original_filename__icontains=search) |
                Q(custom_name__icontains=search) |
                Q(listing__title__icontains=search)
            )
        
        return queryset
    
    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        
        # If filtering by specific listing, return simple array
        listing_id = self.request.query_params.get('listing')
        if listing_id:
            return Response(serializer.data)
        
        # Group documents by property for general listing
        grouped_data = {}
        for doc in serializer.data:
            # Get property info
            property_doc = queryset.get(id=doc['id'])
            property_key = f"{property_doc.listing.title} - {property_doc.listing.city}"
            
            if property_key not in grouped_data:
                grouped_data[property_key] = {
                    'property_title': property_doc.listing.title,
                    'property_location': property_doc.listing.city,
                    'property_id': property_doc.listing.id,
                    'documents': []
                }
            
            # Add property info to document
            doc['property_title'] = property_doc.listing.title
            doc['property_location'] = property_doc.listing.city
            grouped_data[property_key]['documents'].append(doc)
        
        return Response({
            'grouped_documents': grouped_data,
            'total_documents': len(serializer.data)
        })

@api_view(['GET'])
@permission_classes([])
def download_document(request, document_id):
    """Download a document file"""
    try:
        document = PropertyDocument.objects.get(id=document_id)
        
        if not document.document:
            raise Http404("Document file not found")
        
        response = HttpResponse(
            document.document.read(),
            content_type='application/octet-stream'
        )
        response['Content-Disposition'] = f'attachment; filename="{document.original_filename}"'
        return response
        
    except PropertyDocument.DoesNotExist:
        raise Http404("Document not found")

@api_view(['GET'])
@permission_classes([])
def document_stats(request):
    """Get document statistics for dashboard"""
    user_documents = PropertyDocument.objects.all()
    
    stats = {
        'total_documents': user_documents.count(),
        'verified_documents': user_documents.filter(status='verified').count(),
        'pending_documents': user_documents.filter(status='pending_review').count(),
        'uploaded_documents': user_documents.filter(status='uploaded').count(),
        'rejected_documents': user_documents.filter(status='rejected').count(),
        'documents_by_type': {}
    }
    
    # Count by document type
    for doc_type, display_name in PropertyDocument.DOCUMENT_TYPES:
        count = user_documents.filter(document_type=doc_type).count()
        stats['documents_by_type'][doc_type] = {
            'count': count,
            'display_name': display_name
        }
    
    return Response(stats)

@api_view(['PATCH'])
@permission_classes([])
def update_document_status(request, document_id):
    """Update document verification status (admin only)"""
    if not request.user.is_staff:
        return Response(
            {'error': 'Permission denied'}, 
            status=status.HTTP_403_FORBIDDEN
        )
    
    try:
        document = get_object_or_404(PropertyDocument, id=document_id)
        new_status = request.data.get('status')
        
        if new_status not in ['verified', 'rejected', 'pending_review']:
            return Response(
                {'error': 'Invalid status'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        document.status = new_status
        if new_status == 'verified':
            from django.utils import timezone
            document.verified_at = timezone.now()
            document.verified_by = request.user
        
        document.save()
        
        serializer = PropertyDocumentSerializer(document)
        return Response(serializer.data)
        
    except PropertyDocument.DoesNotExist:
        return Response(
            {'error': 'Document not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )

@api_view(['POST'])
@permission_classes([])
def upload_documents(request, listing_id):
    """Upload documents for a property listing"""
    try:
        listing = get_object_or_404(Listing, id=listing_id)
        
        documents = request.FILES.getlist('documents')
        document_types = request.POST.getlist('document_types', [])
        
        if not documents:
            return Response(
                {'error': 'No documents provided'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        uploaded_documents = []
        
        for i, document in enumerate(documents):
            # Get document type for this file
            doc_type = document_types[i] if i < len(document_types) else 'other'
            
            # Create PropertyDocument instance
            property_doc = PropertyDocument.objects.create(
                listing=listing,
                document=document,
                original_filename=document.name,
                document_type=doc_type,
                file_size=document.size,
                status='uploaded'
            )
            
            uploaded_documents.append({
                'id': property_doc.id,
                'filename': property_doc.original_filename,
                'type': property_doc.document_type,
                'size': property_doc.file_size,
                'status': property_doc.status
            })
        
        return Response({
            'success': True,
            'message': f'Successfully uploaded {len(uploaded_documents)} documents',
            'documents': uploaded_documents
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Failed to upload documents: {str(e)}'}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([])
def upload_media(request, listing_id):
    """Upload all media types for a property listing"""
    try:
        listing = get_object_or_404(Listing, id=listing_id)
        
        images = request.FILES.getlist('images')
        videos = request.FILES.getlist('videos')
        floor_plan = request.FILES.get('floor_plan')
        three_d_plan = request.FILES.get('three_d_plan')
        three_sixty_view = request.FILES.get('three_sixty_view')
        
        uploaded_images = []
        uploaded_videos = []
        uploaded_plans = {}
        
        # Upload images
        for image in images:
            property_image = PropertyImage.objects.create(
                listing=listing,
                image=image,
                category='interior',
                alt_text=f"Image for {listing.title}"
            )
            uploaded_images.append({
                'id': property_image.id,
                'url': property_image.image.url if property_image.image else None,
                'category': property_image.category
            })
        
        # Upload videos
        for video in videos:
            property_video = PropertyVideo.objects.create(
                listing=listing,
                video=video,
                title=f"Video for {listing.title}"
            )
            uploaded_videos.append({
                'id': property_video.id,
                'url': property_video.video.url if property_video.video else None
            })
        
        # Upload floor plan
        if floor_plan:
            floor_plan_image = PropertyImage.objects.create(
                listing=listing,
                image=floor_plan,
                category='floor_plan',
                alt_text=f"Floor plan for {listing.title}"
            )
            uploaded_plans['floor_plan'] = {
                'id': floor_plan_image.id,
                'url': floor_plan_image.image.url if floor_plan_image.image else None
            }
        
        # Upload 3D plan
        if three_d_plan:
            three_d_image = PropertyImage.objects.create(
                listing=listing,
                image=three_d_plan,
                category='three_d_plan',
                alt_text=f"3D plan for {listing.title}"
            )
            uploaded_plans['three_d_plan'] = {
                'id': three_d_image.id,
                'url': three_d_image.image.url if three_d_image.image else None
            }
        
        # Upload 360° view
        if three_sixty_view:
            if three_sixty_view.content_type.startswith('image/'):
                # Store as image
                three_sixty_image = PropertyImage.objects.create(
                    listing=listing,
                    image=three_sixty_view,
                    category='three_sixty_view',
                    alt_text=f"360° view for {listing.title}"
                )
                uploaded_plans['three_sixty_view'] = {
                    'id': three_sixty_image.id,
                    'url': three_sixty_image.image.url if three_sixty_image.image else None,
                    'type': 'image'
                }
            else:
                # Store as video
                three_sixty_video = PropertyVideo.objects.create(
                    listing=listing,
                    video=three_sixty_view,
                    title=f"360° view for {listing.title}"
                )
                uploaded_plans['three_sixty_view'] = {
                    'id': three_sixty_video.id,
                    'url': three_sixty_video.video.url if three_sixty_video.video else None,
                    'type': 'video'
                }
        
        return Response({
            'success': True,
            'images': uploaded_images,
            'videos': uploaded_videos,
            'plans': uploaded_plans,
            'message': f'Uploaded {len(uploaded_images)} images, {len(uploaded_videos)} videos, and {len(uploaded_plans)} plans'
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Failed to upload media: {str(e)}'}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([])
def get_user_profile(request):
    """Get user profile information"""
    from .models import User
    user = User.objects.first()  # For demo purposes
    if user:
        serializer = UserSerializer(user)
        return Response(serializer.data)
    return Response({'error': 'No user found'}, status=404)