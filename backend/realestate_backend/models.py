from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    USER_ROLES = [
        ('buyer', 'Buyer'),
        ('seller', 'Seller'),
        ('agent', 'Agent'),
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