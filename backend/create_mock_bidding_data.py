import os
import django
from datetime import datetime, timedelta
from decimal import Decimal

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')
django.setup()

from realestate_backend.models import User, Listing, BiddingSession, Bid

def create_mock_bidding_data():
    # Create mock users for bidding
    bidder1, _ = User.objects.get_or_create(
        username='bidder1',
        defaults={
            'email': 'bidder1@example.com',
            'first_name': 'Rajesh',
            'last_name': 'Kumar',
            'user_role': 'buyer'
        }
    )
    
    bidder2, _ = User.objects.get_or_create(
        username='bidder2',
        defaults={
            'email': 'bidder2@example.com',
            'first_name': 'Priya',
            'last_name': 'Sharma',
            'user_role': 'buyer'
        }
    )
    
    # Get or create seller
    seller, _ = User.objects.get_or_create(
        username='seller1',
        defaults={
            'email': 'seller1@example.com',
            'first_name': 'Amit',
            'last_name': 'Patel',
            'user_role': 'seller'
        }
    )
    
    # Create mock properties with bidding enabled
    property1, _ = Listing.objects.get_or_create(
        title='Luxury Villa in Whitefield',
        defaults={
            'description': 'Beautiful 4BHK villa with modern amenities',
            'listing_type': 'bidding',
            'property_type': 'villa',
            'address': '123 Whitefield Road',
            'city': 'Bangalore',
            'state': 'Karnataka',
            'pincode': '560066',
            'bedrooms': 4,
            'bathrooms': 3,
            'built_up_area': 2500,
            'sale_price': Decimal('12000000'),
            'starting_bid_price': Decimal('10000000'),
            'reserve_price': Decimal('11500000'),
            'minimum_increment': Decimal('50000'),
            'bidding_enabled': True,
            'listed_by': seller,
            'status': 'active'
        }
    )
    
    property2, _ = Listing.objects.get_or_create(
        title='Premium Apartment in Koramangala',
        defaults={
            'description': 'Spacious 3BHK apartment in prime location',
            'listing_type': 'bidding',
            'property_type': 'apartment',
            'address': '456 Koramangala 5th Block',
            'city': 'Bangalore',
            'state': 'Karnataka',
            'pincode': '560095',
            'bedrooms': 3,
            'bathrooms': 2,
            'built_up_area': 1800,
            'sale_price': Decimal('8500000'),
            'starting_bid_price': Decimal('7500000'),
            'reserve_price': Decimal('8200000'),
            'minimum_increment': Decimal('25000'),
            'bidding_enabled': True,
            'listed_by': seller,
            'status': 'active'
        }
    )
    
    # Create bidding sessions
    now = datetime.now()
    
    # Active auction
    session1, _ = BiddingSession.objects.get_or_create(
        listing=property1,
        defaults={
            'start_time': now - timedelta(hours=2),
            'end_time': now + timedelta(hours=22),
            'starting_price': Decimal('10000000'),
            'reserve_price': Decimal('11500000'),
            'bid_increment': Decimal('50000'),
            'status': 'active',
            'auto_extend_minutes': 10,
            'description': 'Premium villa auction - don\'t miss this opportunity!'
        }
    )
    
    # Upcoming auction
    session2, _ = BiddingSession.objects.get_or_create(
        listing=property2,
        defaults={
            'start_time': now + timedelta(hours=4),
            'end_time': now + timedelta(hours=28),
            'starting_price': Decimal('7500000'),
            'reserve_price': Decimal('8200000'),
            'bid_increment': Decimal('25000'),
            'status': 'upcoming',
            'auto_extend_minutes': 15,
            'description': 'Koramangala apartment - prime location!'
        }
    )
    
    # Create mock bids for active session
    if session1.status == 'active':
        Bid.objects.get_or_create(
            session=session1,
            bidder=bidder1,
            amount=Decimal('10050000'),
            defaults={'status': 'outbid'}
        )
        
        Bid.objects.get_or_create(
            session=session1,
            bidder=bidder2,
            amount=Decimal('10150000'),
            defaults={'status': 'outbid'}
        )
        
        Bid.objects.get_or_create(
            session=session1,
            bidder=bidder1,
            amount=Decimal('10300000'),
            defaults={'status': 'winning'}
        )
    
    print("Mock bidding data created successfully!")
    print(f"Properties with bidding: {Listing.objects.filter(bidding_enabled=True).count()}")
    print(f"Bidding sessions: {BiddingSession.objects.count()}")
    print(f"Total bids: {Bid.objects.count()}")

if __name__ == '__main__':
    create_mock_bidding_data()