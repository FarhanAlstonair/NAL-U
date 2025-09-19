import uuid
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
    company_name = models.CharField(max_length=200, blank=True)
    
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

    FACING_CHOICES = [
        ('north', 'North'),
        ('south', 'South'),
        ('east', 'East'),
        ('west', 'West'),
        ('north-east', 'North-East'),
        ('north-west', 'North-West'),
        ('south-east', 'South-East'),
        ('south-west', 'South-West'),
    ]

    FURNISHING_CHOICES = [
        ('fully-furnished', 'Fully Furnished'),
        ('semi-furnished', 'Semi Furnished'),
        ('unfurnished', 'Unfurnished'),
    ]

    STATUS_CHOICES = [
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('sold', 'Sold'),
        ('rented', 'Rented'),
        ('under_review', 'Under Review'),
    ]

    # Basic Info
    title = models.CharField(max_length=200, db_index=True)
    description = models.TextField(blank=True)
    listing_type = models.CharField(max_length=20, choices=LISTING_TYPES, default='sell', db_index=True)
    property_type = models.CharField(max_length=20, choices=PROPERTY_TYPES, db_index=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active', db_index=True)
    
    # Location
    address = models.TextField()
    city = models.CharField(max_length=100, db_index=True)
    locality = models.CharField(max_length=100, blank=True, db_index=True)
    state = models.CharField(max_length=100, default='Karnataka')
    pincode = models.CharField(max_length=10, db_index=True)
    landmark = models.CharField(max_length=200, blank=True)
    
    # Coordinates
    latitude = models.DecimalField(max_digits=10, decimal_places=8, null=True, blank=True)
    longitude = models.DecimalField(max_digits=11, decimal_places=8, null=True, blank=True)
    
    # Property Details
    built_up_area = models.IntegerField(null=True, blank=True)
    carpet_area = models.IntegerField(null=True, blank=True)
    plot_area = models.IntegerField(null=True, blank=True)
    super_area = models.IntegerField(null=True, blank=True)
    bedrooms = models.IntegerField(null=True, blank=True)
    bathrooms = models.IntegerField(null=True, blank=True)
    balconies = models.IntegerField(null=True, blank=True)
    floor_number = models.CharField(max_length=20, blank=True)
    total_floors = models.CharField(max_length=20, blank=True)
    facing = models.CharField(max_length=20, choices=FACING_CHOICES, blank=True)
    furnishing = models.CharField(max_length=20, choices=FURNISHING_CHOICES, blank=True)
    property_age = models.CharField(max_length=20, blank=True)
    
    # Pricing
    sale_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    monthly_rent = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    security_deposit = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    price_negotiable = models.BooleanField(default=False)
    loan_available = models.BooleanField(default=False)
    possession_status = models.CharField(max_length=50, blank=True)
    
    # Bidding specific
    starting_bid_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    reserve_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    minimum_increment = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    bidding_enabled = models.BooleanField(default=False)
    
    # Features & Amenities
    amenities = models.JSONField(default=list, blank=True)
    custom_amenities = models.JSONField(default=list, blank=True)
    property_highlights = models.JSONField(default=list, blank=True)
    nearby_places = models.JSONField(default=list, blank=True)
    
    # Media
    photo = models.ImageField(upload_to="listings/", blank=True, null=True)  # Keep for backward compatibility
    primary_image = models.ImageField(upload_to="listings/images/", blank=True, null=True)
    virtual_tour_url = models.URLField(blank=True)
    
    # Analytics
    views = models.PositiveIntegerField(default=0)
    inquiries = models.PositiveIntegerField(default=0)
    
    # Connect Listing with User
    listed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="listings"
    )

    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['listing_type', 'property_type']),
            models.Index(fields=['city', 'locality']),
            models.Index(fields=['sale_price']),
            models.Index(fields=['monthly_rent']),
        ]

    def __str__(self):
        return f"{self.title} - {self.city} ({self.listed_by.username})"


class PropertyImage(models.Model):
    CATEGORY_CHOICES = [
        ('exterior', 'Exterior'),
        ('interior', 'Interior'),
        ('kitchen', 'Kitchen'),
        ('bathroom', 'Bathroom'),
        ('bedroom', 'Bedroom'),
        ('living_room', 'Living Room'),
        ('balcony', 'Balcony'),
        ('amenities', 'Amenities'),
        ('floor_plan', 'Floor Plan'),
        ('other', 'Other'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    listing = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='listings/images/')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='other')
    is_primary = models.BooleanField(default=False)
    alt_text = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'created_at']

    def __str__(self):
        return f"{self.listing.title} - {self.category}"


class PropertyVideo(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    listing = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name='videos')
    video = models.FileField(upload_to='listings/videos/')
    thumbnail = models.ImageField(upload_to='listings/video_thumbnails/', blank=True)
    title = models.CharField(max_length=200, blank=True)
    duration = models.PositiveIntegerField(null=True, blank=True)  # in seconds
    mime_type = models.CharField(max_length=50, blank=True)
    file_size = models.PositiveBigIntegerField(null=True, blank=True)  # in bytes
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'created_at']

    def __str__(self):
        return f"{self.listing.title} - Video {self.order + 1}"


class PropertyDocument(models.Model):
    DOCUMENT_TYPES = [
        ('ownership', 'Property Ownership Documents'),
        ('approval', 'Building Approvals'),
        ('tax', 'Property Tax Receipts'),
        ('noc', 'NOC Certificates'),
        ('floor_plan', 'Floor Plans'),
        ('legal', 'Legal Documents'),
        ('other', 'Other'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    listing = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name='documents')
    document = models.FileField(upload_to='listings/documents/')
    document_type = models.CharField(max_length=20, choices=DOCUMENT_TYPES)
    file_name = models.CharField(max_length=200)
    file_size = models.PositiveBigIntegerField(null=True, blank=True)  # in bytes
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.listing.title} - {self.get_document_type_display()}"