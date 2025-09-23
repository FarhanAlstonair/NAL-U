from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
import json

@csrf_exempt
@require_http_methods(["GET", "POST"])
def listings_view(request):
    if request.method == 'GET':
        try:
            from .models import Listing
            listings = Listing.objects.all()
            data = []
            for listing in listings:
                data.append({
                    'id': listing.id,
                    'title': listing.title,
                    'listing_type': listing.listing_type,
                    'property_type': listing.property_type,
                    'city': listing.city,
                    'locality': listing.locality,
                    'sale_price': float(listing.sale_price) if listing.sale_price else None,
                    'monthly_rent': float(listing.monthly_rent) if listing.monthly_rent else None,
                    'bedrooms': listing.bedrooms,
                    'bathrooms': listing.bathrooms,
                    'built_up_area': listing.built_up_area,
                    'photo': listing.photo.url if listing.photo else None,
                    'created_at': listing.created_at.isoformat() if listing.created_at else None,
                })
            return JsonResponse(data, safe=False)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    
    elif request.method == 'POST':
        try:
            from .models import Listing, User
            data = json.loads(request.body) if request.body else {}
            
            # Get or create default user
            user, created = User.objects.get_or_create(
                username='default_seller',
                defaults={
                    'email': 'seller@example.com',
                    'user_role': 'seller'
                }
            )
            
            listing = Listing.objects.create(
                title=data.get('title', 'Untitled'),
                listing_type=data.get('listing_type', 'sell'),
                property_type=data.get('property_type', 'apartment'),
                address=data.get('address', ''),
                city=data.get('city', ''),
                locality=data.get('locality', ''),
                sale_price=data.get('sale_price'),
                monthly_rent=data.get('monthly_rent'),
                bedrooms=data.get('bedrooms'),
                bathrooms=data.get('bathrooms'),
                built_up_area=data.get('built_up_area'),
                listed_by=user
            )
            
            return JsonResponse({
                'id': listing.id,
                'title': listing.title,
                'message': 'Listing created successfully'
            }, status=201)
            
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)