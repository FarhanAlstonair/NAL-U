from django.contrib.auth.models import AbstractUser
from django.db import models
from django.conf import settings

class User(AbstractUser):
    USER_ROLES = [
        ('buyer', 'Buyer'),
        ('seller', 'Seller'),
        ('agent', 'Agent'),
        ('admin', 'Admin'),
    ]
    
    user_role = models.CharField(max_length=10, choices=USER_ROLES)
    mobile = models.CharField(max_length=15, blank=True)
    
    # Agent specific fields
    has_agency = models.CharField(max_length=3, choices=[('yes', 'Yes'), ('no', 'No')], blank=True)
    agency_name = models.CharField(max_length=200, blank=True)
    rera_number = models.CharField(max_length=100, blank=True)
    experience = models.IntegerField(null=True, blank=True)
    specialization = models.CharField(max_length=50, blank=True)
    office_address = models.TextField(blank=True)
    areas_of_operation = models.TextField(blank=True)
    property_types = models.JSONField(default=list, blank=True)
    website = models.URLField(blank=True)
    profile_photo = models.ImageField(upload_to='profiles/', blank=True)

    def __str__(self):
        return f"{self.username} ({self.user_role})"


class Listing(models.Model):
    PROPERTY_TYPES = [
        ('apartment', 'Apartment'),
        ('villa', 'Villa'),
        ('house', 'House'),
        ('commercial', 'Commercial'),
        ('pg-coliving', 'PG/Co-living'),
    ]
    
    LISTING_TYPES = [
        ('sell', 'Sell'),
        ('rent', 'Rent'),
        ('urgent-sale', 'Urgent Sale'),
        ('bidding', 'Bidding'),
    ]

    # Basic Info
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    listing_type = models.CharField(max_length=20, choices=LISTING_TYPES, default='sell')
    property_type = models.CharField(max_length=20, choices=PROPERTY_TYPES)
    
    # Location
    address = models.TextField()
    city = models.CharField(max_length=100)
    locality = models.CharField(max_length=100, blank=True)
    state = models.CharField(max_length=100, default='Karnataka')
    pincode = models.CharField(max_length=10)
    
    # Property Details
    built_up_area = models.IntegerField(null=True, blank=True)
    carpet_area = models.IntegerField(null=True, blank=True)
    bedrooms = models.IntegerField(null=True, blank=True)
    bathrooms = models.IntegerField(null=True, blank=True)
    facing = models.CharField(max_length=20, blank=True)
    furnishing = models.CharField(max_length=20, blank=True)
    property_age = models.CharField(max_length=20, blank=True)
    
    # Pricing
    sale_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    monthly_rent = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    security_deposit = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    possession_status = models.CharField(max_length=50, blank=True)
    
    # Features
    amenities = models.JSONField(default=list, blank=True)
    
    # Urgent Sale specific fields
    urgent_sale_start_date = models.DateField(null=True, blank=True)
    urgent_sale_start_time = models.TimeField(null=True, blank=True)
    urgent_sale_end_date = models.DateField(null=True, blank=True)
    urgent_sale_end_time = models.TimeField(null=True, blank=True)
    
    # Media
    photo = models.ImageField(upload_to="listings/", blank=True, null=True)
    images = models.JSONField(default=list, blank=True)  # Store multiple image URLs
    
    # Connect Listing with User
    listed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="listings"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.city} ({self.listed_by.username})"