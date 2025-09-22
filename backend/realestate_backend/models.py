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
    
    CONTACT_TYPES = [
        ('owner', 'Owner'),
        ('agent', 'Agent'),
    ]

    # Personal Details
    owner_name = models.CharField(max_length=255, default='Unknown Owner')
    company_name = models.CharField(max_length=255, blank=True, null=True)
    mobile = models.CharField(max_length=20, default='0000000000')
    email = models.EmailField(default='unknown@example.com')
    
    # Property Info
    title = models.CharField(max_length=500)
    description = models.TextField(blank=True, null=True)
    category = models.CharField(max_length=100, blank=True, null=True)
    price = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    specifications = models.JSONField(default=list, blank=True)
    
    # Listing & Property Type
    listing_type = models.CharField(max_length=20, choices=LISTING_TYPES, default='sell')
    property_type = models.CharField(max_length=20, choices=PROPERTY_TYPES)
    
    # Property Details
    built_up_area = models.IntegerField(blank=True, null=True)
    carpet_area = models.IntegerField(blank=True, null=True)
    plot_area = models.IntegerField(blank=True, null=True)
    super_area = models.IntegerField(blank=True, null=True)
    bedrooms = models.IntegerField(blank=True, null=True)
    bathrooms = models.IntegerField(blank=True, null=True)
    balconies = models.IntegerField(blank=True, null=True)
    floor_number = models.CharField(max_length=50, blank=True, null=True)
    total_floors = models.CharField(max_length=50, blank=True, null=True)
    facing = models.CharField(max_length=50, blank=True)
    furnishing = models.CharField(max_length=50, blank=True)
    property_age = models.CharField(max_length=50, blank=True)
    lease_terms = models.TextField(blank=True, null=True)
    common_facilities = models.JSONField(default=list, blank=True)
    
    # Pricing
    sale_price = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    price_per_sqft = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    monthly_rent = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    security_deposit = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    price_negotiable = models.BooleanField(default=False)
    loan_availability = models.BooleanField(default=False)
    possession_status = models.CharField(max_length=100, blank=True)
    
    # Bidding specific
    starting_bidding_price = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    minimum_increment = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    reserve_price = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    auction_start_date = models.DateField(blank=True, null=True)
    auction_start_time = models.TimeField(blank=True, null=True)
    auction_end_date = models.DateField(blank=True, null=True)
    auction_end_time = models.TimeField(blank=True, null=True)
    timezone = models.CharField(max_length=50, blank=True, null=True)
    urgent_sale_start_date = models.DateField(blank=True, null=True)
    urgent_sale_start_time = models.TimeField(blank=True, null=True)
    urgent_sale_end_date = models.DateField(blank=True, null=True)
    urgent_sale_end_time = models.TimeField(blank=True, null=True)
    actual_price = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    deposit_requirement = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    bidder_registration_fee = models.DecimalField(max_digits=15, decimal_places=2, blank=True, null=True)
    auction_eligibility = models.CharField(max_length=100, blank=True, null=True)
    
    # Location
    city = models.CharField(max_length=100)
    locality = models.CharField(max_length=200)
    address = models.TextField()
    landmark = models.CharField(max_length=200, blank=True, null=True)
    pincode = models.CharField(max_length=10, blank=True, null=True)
    latitude = models.DecimalField(max_digits=10, decimal_places=8, blank=True, null=True)
    longitude = models.DecimalField(max_digits=11, decimal_places=8, blank=True, null=True)
    nearby_places = models.JSONField(default=list, blank=True)
    
    # Features
    amenities = models.JSONField(default=list, blank=True)
    features = models.JSONField(default=list, blank=True)
    highlights = models.JSONField(default=list, blank=True)
    
    # Media
    images = models.JSONField(default=list, blank=True)
    videos = models.JSONField(default=list, blank=True)
    house_plan = models.FileField(upload_to='house_plans/', blank=True, null=True)
    three_d_plan = models.FileField(upload_to='3d_plans/', blank=True, null=True)
    three_sixty_view = models.FileField(upload_to='360_views/', blank=True, null=True)
    virtual_tours = models.JSONField(default=list, blank=True)
    
    # Contact & Verification
    contact_type = models.CharField(max_length=10, choices=CONTACT_TYPES, default='owner')
    kyc_verified = models.BooleanField(default=False)
    phone_verified = models.BooleanField(default=False)
    email_verified = models.BooleanField(default=False)
    
    # System fields
    photo = models.ImageField(upload_to="listings/", blank=True, null=True)
    state = models.CharField(max_length=100, default='Karnataka')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # Connect Listing with User
    listed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="listings"
    )


class PropertyDocument(models.Model):
    property = models.ForeignKey(Listing, related_name='documents', on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    file_url = models.URLField(default='')
    file_size = models.CharField(max_length=50, blank=True, null=True)
    file_type = models.CharField(max_length=50, blank=True, null=True)
    document_type = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.property.title}"

class ContactInquiry(models.Model):
    property = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name='inquiries')
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.property.title}"