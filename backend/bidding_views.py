from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from realestate_backend.models import Listing, BiddingSession, Bid

@api_view(['POST'])
@permission_classes([])
def enable_bidding(request, listing_id):
    """Enable bidding for a property"""
    try:
        listing = get_object_or_404(Listing, id=listing_id)
        
        # Create bidding session
        session = BiddingSession.objects.create(
            listing=listing,
            start_time=request.data.get('startTime'),
            end_time=request.data.get('endTime'),
            starting_price=request.data.get('startingPrice'),
            reserve_price=request.data.get('reservePrice'),
            bid_increment=request.data.get('bidIncrement', 10000),
            auto_extend_minutes=request.data.get('extensionMinutes', 10),
            description=request.data.get('description', ''),
            status='upcoming'
        )
        
        # Update listing
        listing.bidding_enabled = True
        listing.listing_type = 'bidding'
        listing.save()
        
        return Response({
            'message': 'Bidding enabled successfully',
            'session_id': session.id
        })
        
    except Exception as e:
        return Response(
            {'error': str(e)}, 
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([])
def bidding_sessions(request):
    """Get all bidding sessions"""
    sessions = BiddingSession.objects.select_related('listing').prefetch_related('bids__bidder')
    
    data = []
    for session in sessions:
        highest_bid = session.bids.first()
        data.append({
            'id': session.id,
            'propertyId': session.listing.id,
            'propertyTitle': session.listing.title,
            'propertyImage': session.listing.primary_image.url if session.listing.primary_image else None,
            'propertyLocation': f"{session.listing.locality}, {session.listing.city}",
            'status': session.status,
            'startTime': session.start_time.isoformat(),
            'endTime': session.end_time.isoformat(),
            'reservePrice': float(session.reserve_price),
            'startingPrice': float(session.starting_price),
            'bidIncrement': float(session.bid_increment),
            'highestBid': float(highest_bid.amount) if highest_bid else float(session.starting_price),
            'bidderCount': session.bids.values('bidder').distinct().count(),
            'bids': [{
                'id': bid.id,
                'amount': float(bid.amount),
                'bidderName': f"{bid.bidder.first_name} {bid.bidder.last_name}",
                'timestamp': bid.timestamp.isoformat()
            } for bid in session.bids.all()[:10]]
        })
    
    return Response(data)

@api_view(['GET'])
@permission_classes([])
def bidding_session_detail(request, session_id):
    """Get detailed bidding session info"""
    try:
        session = BiddingSession.objects.select_related('listing').prefetch_related('bids__bidder').get(id=session_id)
        highest_bid = session.bids.first()
        
        data = {
            'id': session.id,
            'propertyId': session.listing.id,
            'propertyTitle': session.listing.title,
            'propertyImage': session.listing.primary_image.url if session.listing.primary_image else None,
            'propertyLocation': f"{session.listing.locality}, {session.listing.city}",
            'status': session.status,
            'startTime': session.start_time.isoformat(),
            'endTime': session.end_time.isoformat(),
            'reservePrice': float(session.reserve_price),
            'startingPrice': float(session.starting_price),
            'bidIncrement': float(session.bid_increment),
            'highestBid': float(highest_bid.amount) if highest_bid else float(session.starting_price),
            'bidderCount': session.bids.values('bidder').distinct().count(),
            'bids': [{
                'id': bid.id,
                'amount': float(bid.amount),
                'bidderName': f"{bid.bidder.first_name} {bid.bidder.last_name}",
                'timestamp': bid.timestamp.isoformat()
            } for bid in session.bids.all()]
        }
        
        return Response(data)
        
    except BiddingSession.DoesNotExist:
        return Response(
            {'error': 'Bidding session not found'}, 
            status=status.HTTP_404_NOT_FOUND
        )