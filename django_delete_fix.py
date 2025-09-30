# Django Backend Delete Fix
# Add this to your Django views.py

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
import json

@csrf_exempt
@require_http_methods(["DELETE"])
def delete_listing(request, listing_id):
    """Delete a property listing"""
    try:
        # Import your Listing model here
        from .models import Listing  # Adjust import path as needed
        
        # Get the listing
        try:
            listing = Listing.objects.get(id=listing_id)
        except Listing.DoesNotExist:
            return JsonResponse({
                'error': 'Property not found',
                'detail': f'Property with ID {listing_id} does not exist'
            }, status=404)
        
        # Delete the listing
        listing.delete()
        
        return JsonResponse({
            'success': True,
            'message': f'Property {listing_id} deleted successfully'
        }, status=200)
        
    except Exception as e:
        return JsonResponse({
            'error': 'Internal server error',
            'detail': str(e)
        }, status=500)

# Add this to your urls.py
# path('api/listings/<int:listing_id>/', delete_listing, name='delete_listing'),

# Alternative: If using Django REST Framework ViewSet
from rest_framework import viewsets, status
from rest_framework.response import Response

class ListingViewSet(viewsets.ModelViewSet):
    # ... other methods ...
    
    def destroy(self, request, *args, **kwargs):
        """Delete a listing"""
        try:
            instance = self.get_object()
            instance.delete()
            return Response({
                'success': True,
                'message': f'Property {kwargs.get("pk")} deleted successfully'
            }, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({
                'error': 'Failed to delete property',
                'detail': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)