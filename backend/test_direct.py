import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')
django.setup()

from realestate_backend.models import Listing
from realestate_backend.serializers import ListingSerializer

listings = Listing.objects.all()
print(f"Found {listings.count()} listings")

for listing in listings:
    print(f"- {listing.title} ({listing.listing_type})")

serializer = ListingSerializer(listings, many=True)
print(f"Serialized data: {len(serializer.data)} items")