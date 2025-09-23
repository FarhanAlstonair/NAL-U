from django.http import JsonResponse
from realestate_backend.models import Listing
from realestate_backend.serializers import ListingSerializer

def simple_listings(request):
    try:
        listings = Listing.objects.all()
        data = []
        for listing in listings:
            data.append({
                'id': listing.id,
                'title': listing.title,
                'listing_type': listing.listing_type,
                'property_type': listing.property_type,
                'city': listing.city,
                'sale_price': str(listing.sale_price) if listing.sale_price else None,
                'monthly_rent': str(listing.monthly_rent) if listing.monthly_rent else None,
                'bedrooms': listing.bedrooms,
                'bathrooms': listing.bathrooms,
                'built_up_area': listing.built_up_area,
                'photo': listing.photo.url if listing.photo else None,
            })
        return JsonResponse(data, safe=False)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)