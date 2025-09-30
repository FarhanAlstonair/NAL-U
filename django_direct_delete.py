# Django Direct Delete - bypasses model relationships
# Add this to your Django views.py

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.db import connection
import json

@csrf_exempt
@require_http_methods(["DELETE"])
def direct_delete_listing(request, listing_id):
    """Delete property directly from database table"""
    try:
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
            
            # Delete the main listing
            cursor.execute(
                "DELETE FROM realestate_backend_listing WHERE id = %s", 
                [listing_id]
            )
            
            if cursor.rowcount == 0:
                return JsonResponse({
                    'error': 'Property not found',
                    'detail': f'Property with ID {listing_id} does not exist'
                }, status=404)
            
            return JsonResponse({
                'success': True,
                'message': f'Property {listing_id} deleted successfully'
            }, status=200)
            
    except Exception as e:
        return JsonResponse({
            'error': 'Failed to delete property',
            'detail': str(e)
        }, status=500)

# Add this URL pattern to your urls.py:
# path('api/listings/<int:listing_id>/direct-delete/', direct_delete_listing, name='direct_delete_listing'),