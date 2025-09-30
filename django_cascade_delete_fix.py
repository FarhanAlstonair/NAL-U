# Django Cascade Delete Fix
# Add this to your Django views.py to handle proper deletion

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.db import transaction
import os

@csrf_exempt
@require_http_methods(["DELETE"])
def delete_listing_with_media(request, listing_id):
    """Delete a property listing and all related media files"""
    try:
        # Import your models
        from .models import Listing, PropertyImage, PropertyVideo  # Adjust import as needed
        
        with transaction.atomic():
            # Get the listing
            try:
                listing = Listing.objects.get(id=listing_id)
            except Listing.DoesNotExist:
                return JsonResponse({
                    'error': 'Property not found',
                    'detail': f'Property with ID {listing_id} does not exist'
                }, status=404)
            
            # Delete related images and their files
            images = PropertyImage.objects.filter(listing=listing)
            for image in images:
                if image.image and os.path.exists(image.image.path):
                    os.remove(image.image.path)
                image.delete()
            
            # Delete related videos and their files  
            videos = PropertyVideo.objects.filter(listing=listing)
            for video in videos:
                if video.video and os.path.exists(video.video.path):
                    os.remove(video.video.path)
                video.delete()
            
            # Delete the listing itself
            listing.delete()
            
            return JsonResponse({
                'success': True,
                'message': f'Property {listing_id} and all related media deleted successfully'
            }, status=200)
            
    except Exception as e:
        return JsonResponse({
            'error': 'Failed to delete property',
            'detail': str(e)
        }, status=500)

# Alternative: Update your existing models.py to ensure proper cascade deletion
MODEL_CASCADE_FIX = '''
# In your models.py, ensure foreign keys have proper CASCADE deletion:

class PropertyImage(models.Model):
    listing = models.ForeignKey(
        'Listing', 
        on_delete=models.CASCADE,  # This ensures images are deleted when listing is deleted
        related_name='images'
    )
    image = models.ImageField(upload_to='property_images/')
    category = models.CharField(max_length=50, default='interior')
    created_at = models.DateTimeField(auto_now_add=True)

class PropertyVideo(models.Model):
    listing = models.ForeignKey(
        'Listing', 
        on_delete=models.CASCADE,  # This ensures videos are deleted when listing is deleted
        related_name='videos'
    )
    video = models.FileField(upload_to='property_videos/')
    title = models.CharField(max_length=200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

# Remove or comment out any BiddingSession model if it's causing issues:
# class BiddingSession(models.Model):
#     listing = models.ForeignKey('Listing', on_delete=models.CASCADE)
#     # ... other fields
'''

print("Apply this fix to handle proper cascade deletion of properties with media files.")