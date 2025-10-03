#!/usr/bin/env python
import os
import sys
import django
from decimal import Decimal

# Add the project directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')
django.setup()

from realestate_backend.models import User, Listing

def create_sample_data():
    print("Creating sample properties...")
    
    # Create a default user if none exists
    user, created = User.objects.get_or_create(
        username='seller1',
        defaults={
            'email': 'seller1@example.com',
            'user_role': 'seller',
            'first_name': 'John',
            'last_name': 'Doe'
        }
    )
    if created:
        user.set_password('password123')
        user.save()
        print(f"Created user: {user.username}")
    else:
        print(f"Using existing user: {user.username}")
    
    # Sample properties data
    properties_data = [
        {
            'title': 'Luxury 3BHK Apartment in Koramangala',
            'description': 'Beautiful 3BHK apartment with modern amenities in prime location',
            'listing_type': 'sell',
            'property_type': 'apartment',
            'address': '123 Main Street, Koramangala',
            'city': 'Bangalore',
            'locality': 'Koramangala',
            'state': 'Karnataka',
            'pincode': '560034',
            'built_up_area': 1200,
            'carpet_area': 1000,
            'bedrooms': 3,
            'bathrooms': 2,
            'balconies': 2,
            'facing': 'east',
            'furnishing': 'semi-furnished',
            'property_age': '2-5 years',
            'sale_price': Decimal('8500000'),  # 85 Lakhs
            'price_negotiable': True,
            'possession_status': 'Ready to move',
            'amenities': ['parking', 'gym', 'swimming_pool', 'security'],
            'status': 'active'
        },
        {
            'title': 'Spacious 2BHK Villa in Whitefield',
            'description': 'Independent villa with garden and parking space',
            'listing_type': 'sell',
            'property_type': 'villa',
            'address': '456 Garden Road, Whitefield',
            'city': 'Bangalore',
            'locality': 'Whitefield',
            'state': 'Karnataka',
            'pincode': '560066',
            'built_up_area': 1500,
            'carpet_area': 1300,
            'plot_area': 2000,
            'bedrooms': 2,
            'bathrooms': 2,
            'balconies': 1,
            'facing': 'north',
            'furnishing': 'unfurnished',
            'property_age': '1-2 years',
            'sale_price': Decimal('12000000'),  # 1.2 Crores
            'price_negotiable': False,
            'possession_status': 'Ready to move',
            'amenities': ['parking', 'garden', 'security'],
            'status': 'active'
        },
        {
            'title': 'Modern 4BHK House in Indiranagar',
            'description': 'Newly constructed house with all modern facilities',
            'listing_type': 'sell',
            'property_type': 'house',
            'address': '789 Park Avenue, Indiranagar',
            'city': 'Bangalore',
            'locality': 'Indiranagar',
            'state': 'Karnataka',
            'pincode': '560038',
            'built_up_area': 2200,
            'carpet_area': 2000,
            'bedrooms': 4,
            'bathrooms': 3,
            'balconies': 3,
            'facing': 'south',
            'furnishing': 'fully-furnished',
            'property_age': 'Under construction',
            'sale_price': Decimal('15500000'),  # 1.55 Crores
            'price_negotiable': True,
            'possession_status': 'Under construction',
            'amenities': ['parking', 'gym', 'swimming_pool', 'security', 'elevator'],
            'status': 'active'
        },
        {
            'title': 'Cozy 1BHK Apartment in HSR Layout',
            'description': 'Perfect for young professionals, well-connected location',
            'listing_type': 'sell',
            'property_type': 'apartment',
            'address': '321 Tech Street, HSR Layout',
            'city': 'Bangalore',
            'locality': 'HSR Layout',
            'state': 'Karnataka',
            'pincode': '560102',
            'built_up_area': 650,
            'carpet_area': 550,
            'bedrooms': 1,
            'bathrooms': 1,
            'balconies': 1,
            'facing': 'west',
            'furnishing': 'semi-furnished',
            'property_age': '5-10 years',
            'sale_price': Decimal('4200000'),  # 42 Lakhs
            'price_negotiable': True,
            'possession_status': 'Ready to move',
            'amenities': ['parking', 'security', 'power_backup'],
            'status': 'active'
        },
        {
            'title': 'Premium 3BHK Penthouse in Brigade Road',
            'description': 'Luxury penthouse with city view and premium amenities',
            'listing_type': 'sell',
            'property_type': 'apartment',
            'address': '555 Brigade Road, Central Bangalore',
            'city': 'Bangalore',
            'locality': 'Brigade Road',
            'state': 'Karnataka',
            'pincode': '560001',
            'built_up_area': 1800,
            'carpet_area': 1600,
            'bedrooms': 3,
            'bathrooms': 3,
            'balconies': 2,
            'facing': 'north-east',
            'furnishing': 'fully-furnished',
            'property_age': '1-2 years',
            'sale_price': Decimal('22000000'),  # 2.2 Crores
            'price_negotiable': False,
            'possession_status': 'Ready to move',
            'amenities': ['parking', 'gym', 'swimming_pool', 'security', 'elevator', 'club_house'],
            'status': 'active'
        }
    ]
    
    # Create properties
    created_count = 0
    for prop_data in properties_data:
        # Check if property already exists
        existing = Listing.objects.filter(
            title=prop_data['title'],
            city=prop_data['city']
        ).first()
        
        if not existing:
            prop_data['listed_by'] = user
            listing = Listing.objects.create(**prop_data)
            print(f"✅ Created: {listing.title} - ₹{listing.sale_price}")
            created_count += 1
        else:
            print(f"⚠️ Already exists: {prop_data['title']}")
    
    print(f"\n🎉 Created {created_count} new properties!")
    print(f"📊 Total properties in database: {Listing.objects.count()}")
    
    # Show all properties
    print("\n📋 All properties:")
    for listing in Listing.objects.all().order_by('-created_at'):
        price_formatted = f"₹{listing.sale_price:,.0f}" if listing.sale_price else "N/A"
        print(f"  • {listing.title} - {listing.city} - {price_formatted}")

if __name__ == '__main__':
    create_sample_data()