from django.db import models
from django.conf import settings
from realestate_backend.models import Listing

# Add these models to your models.py file

class BiddingSession(models.Model):
    STATUS_CHOICES = [
        ('upcoming', 'Upcoming'),
        ('active', 'Active'),
        ('ended', 'Ended'),
        ('cancelled', 'Cancelled'),
    ]
    
    listing = models.OneToOneField(Listing, on_delete=models.CASCADE, related_name='bidding_session')
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    starting_price = models.DecimalField(max_digits=12, decimal_places=2)
    reserve_price = models.DecimalField(max_digits=12, decimal_places=2)
    bid_increment = models.DecimalField(max_digits=10, decimal_places=2, default=10000)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='upcoming')
    auto_extend_minutes = models.IntegerField(default=10)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Auction: {self.listing.title}"

class Bid(models.Model):
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('outbid', 'Outbid'),
        ('winning', 'Winning'),
    ]
    
    session = models.ForeignKey(BiddingSession, on_delete=models.CASCADE, related_name='bids')
    bidder = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    timestamp = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-amount', '-timestamp']
    
    def __str__(self):
        return f"Bid: ₹{self.amount} by {self.bidder.username}"