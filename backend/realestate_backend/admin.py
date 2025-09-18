from django.contrib import admin
from .models import User, Listing

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'user_role', 'mobile']
    list_filter = ['user_role']

@admin.register(Listing)
class ListingAdmin(admin.ModelAdmin):
    list_display = ['title', 'city', 'property_type', 'listing_type', 'sale_price', 'monthly_rent', 'listed_by', 'created_at']
    list_filter = ['property_type', 'listing_type', 'city']
    search_fields = ['title', 'city', 'address']