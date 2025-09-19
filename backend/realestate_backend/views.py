from rest_framework import status, viewsets, permissions
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.shortcuts import get_object_or_404
from .serializers import (
    UserRegistrationSerializer,
    UserLoginSerializer,
    UserSerializer,
    ListingDetailSerializer,
    ListingCreateUpdateSerializer,
    ListingListSerializer
)
from .models import User, Listing, PropertyImage, PropertyVideo, PropertyDocument

@api_view(['GET'])
@permission_classes([AllowAny])
def api_root(request):
    """API root endpoint"""
    return Response({
        'message': 'Real Estate API',
        'endpoints': {
            'register': '/api/register/',
            'login': '/api/login/',
            'listings': '/api/listings/',
        }
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': 'User registered successfully',
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    serializer = UserLoginSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.validated_data['user']
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': 'Login successful',
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_200_OK)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Listings API
class ListingViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.AllowAny]
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ListingDetailSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return ListingCreateUpdateSerializer
        else:
            return ListingListSerializer
    
    def get_queryset(self):
        queryset = Listing.objects.select_related('listed_by').prefetch_related(
            'images', 'videos', 'documents'
        ).order_by('-created_at')
        
        # Filter by authenticated user for seller dashboard
        if self.request.user.is_authenticated and self.request.user.user_role in ['seller', 'agent']:
            return queryset.filter(listed_by=self.request.user)
        
        return queryset
    
    def retrieve(self, request, *args, **kwargs):
        """Get detailed property information"""
        instance = self.get_object()
        
        # Increment view count
        instance.views += 1
        instance.save(update_fields=['views'])
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
    
    def create(self, request, *args, **kwargs):
        print(f"POST data received: {dict(request.data)}")
        print(f"Content-Type: {request.content_type}")
        print(f"User authenticated: {request.user.is_authenticated}")
        print(f"Files received: {list(request.FILES.keys())}")
        
        # Handle primary image if uploaded
        if 'primary_image' in request.FILES:
            print(f"Primary image received: {request.FILES['primary_image'].name}")
        
        serializer = self.get_serializer(data=request.data)
        if not serializer.is_valid():
            print(f"Validation errors: {serializer.errors}")
            return Response({
                'error': 'Validation failed',
                'details': serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            print(f"Property created successfully: {serializer.data.get('id')}")
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)
        except Exception as e:
            print(f"Error during creation: {str(e)}")
            import traceback
            traceback.print_exc()
            return Response({
                'error': 'Creation failed',
                'details': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    def perform_create(self, serializer):
        if self.request.user.is_authenticated:
            serializer.save(listed_by=self.request.user)
        else:
            # Create or get anonymous user for testing
            anonymous_user, created = User.objects.get_or_create(
                username='anonymous',
                defaults={
                    'user_role': 'seller',
                    'email': 'anonymous@example.com',
                    'first_name': 'Anonymous',
                    'last_name': 'User'
                }
            )
            serializer.save(listed_by=anonymous_user)
    
    @action(detail=True, methods=['post'])
    def upload_images(self, request, pk=None):
        """Upload multiple images for a property"""
        listing = self.get_object()
        images = request.FILES.getlist('images')
        categories = request.data.getlist('categories', [])
        
        created_images = []
        for i, image in enumerate(images):
            category = categories[i] if i < len(categories) else 'interior'
            property_image = PropertyImage.objects.create(
                listing=listing,
                image=image,
                category=category,
                order=i,
                is_primary=(i == 0)  # First image is primary
            )
            created_images.append(property_image)
        
        # Update listing's primary_image field with first uploaded image
        if created_images:
            listing.primary_image = created_images[0].image
            listing.save(update_fields=['primary_image'])
        
        return Response({
            'message': f'{len(created_images)} images uploaded successfully',
            'image_count': len(created_images)
        })
    
    @action(detail=True, methods=['post'])
    def upload_videos(self, request, pk=None):
        """Upload videos for a property"""
        listing = self.get_object()
        videos = request.FILES.getlist('videos')
        
        created_videos = []
        for i, video in enumerate(videos):
            property_video = PropertyVideo.objects.create(
                listing=listing,
                video=video,
                title=f"Property Video {i+1}",
                order=i
            )
            created_videos.append(property_video)
        
        return Response({
            'message': f'{len(created_videos)} videos uploaded successfully',
            'video_count': len(created_videos)
        })
    
    @action(detail=True, methods=['post'])
    def upload_documents(self, request, pk=None):
        """Upload documents for a property"""
        listing = self.get_object()
        documents = request.FILES.getlist('documents')
        document_types = request.data.getlist('document_types', [])
        
        created_docs = []
        for i, document in enumerate(documents):
            doc_type = document_types[i] if i < len(document_types) else 'other'
            property_doc = PropertyDocument.objects.create(
                listing=listing,
                document=document,
                document_type=doc_type,
                file_name=document.name,
                file_size=document.size
            )
            created_docs.append(property_doc)
        
        return Response({
            'message': f'{len(created_docs)} documents uploaded successfully',
            'document_count': len(created_docs)
        })
    
    @action(detail=True, methods=['post'])
    def increment_inquiries(self, request, pk=None):
        """Increment inquiry count when someone contacts about property"""
        listing = self.get_object()
        listing.inquiries += 1
        listing.save(update_fields=['inquiries'])
        
        return Response({'inquiries': listing.inquiries})
