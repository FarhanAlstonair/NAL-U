from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User, Listing, PropertyImage, PropertyVideo, PropertyDocument


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = [
            'username', 'email', 'password', 'confirm_password', 'first_name', 
            'last_name', 'mobile', 'company_name', 'user_role', 'has_agency', 'agency_name', 
            'rera_number', 'experience', 'specialization', 'office_address',
            'areas_of_operation', 'property_types', 'website', 'profile_photo'
        ]
    
    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords don't match")
        return data
    
    def create(self, validated_data):
        validated_data.pop('confirm_password')
        password = validated_data.pop('password')
        user = User.objects.create_user(**validated_data)
        user.set_password(password)
        user.save()
        return user


class UserLoginSerializer(serializers.Serializer):
    email_mobile = serializers.CharField()
    password = serializers.CharField()
    
    def validate(self, data):
        email_mobile = data.get('email_mobile')
        password = data.get('password')
        
        user = None
        if '@' in email_mobile:
            try:
                user = User.objects.get(email=email_mobile)
            except User.DoesNotExist:
                pass
        else:
            try:
                user = User.objects.get(mobile=email_mobile)
            except User.DoesNotExist:
                pass
        
        if user and user.check_password(password):
            data['user'] = user
            return data
        
        raise serializers.ValidationError("Invalid credentials")


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name', 
            'mobile', 'company_name', 'user_role'
        ]


class PropertyImageSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()
    
    class Meta:
        model = PropertyImage
        fields = [
            'id', 'url', 'category', 'is_primary', 
            'alt_text', 'order'
        ]
    
    def get_url(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class PropertyVideoSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()
    thumbnail_url = serializers.SerializerMethodField()
    
    class Meta:
        model = PropertyVideo
        fields = [
            'id', 'url', 'thumbnail_url', 'title', 'duration', 
            'mime_type', 'file_size', 'order'
        ]
    
    def get_url(self, obj):
        if obj.video:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.video.url)
            return obj.video.url
        return None
    
    def get_thumbnail_url(self, obj):
        if obj.thumbnail:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.thumbnail.url)
            return obj.thumbnail.url
        return None


class PropertyDocumentSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()
    
    class Meta:
        model = PropertyDocument
        fields = [
            'id', 'url', 'document_type', 'file_name', 'file_size'
        ]
    
    def get_url(self, obj):
        if obj.document:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.document.url)
            return obj.document.url
        return None


class ListingDetailSerializer(serializers.ModelSerializer):
    """Comprehensive serializer for property details view"""
    listed_by = UserSerializer(read_only=True)
    images = PropertyImageSerializer(many=True, read_only=True)
    videos = PropertyVideoSerializer(many=True, read_only=True)
    documents = PropertyDocumentSerializer(many=True, read_only=True)
    primary_image_url = serializers.SerializerMethodField()
    price_per_sqft = serializers.SerializerMethodField()
    
    class Meta:
        model = Listing
        fields = [
            # Basic Info
            'id', 'title', 'description', 'listing_type', 'property_type', 'status',
            
            # Location
            'address', 'city', 'locality', 'state', 'pincode', 'landmark',
            'latitude', 'longitude',
            
            # Property Details
            'built_up_area', 'carpet_area', 'plot_area', 'super_area',
            'bedrooms', 'bathrooms', 'balconies', 'floor_number', 'total_floors',
            'facing', 'furnishing', 'property_age',
            
            # Pricing
            'sale_price', 'monthly_rent', 'security_deposit', 'price_negotiable',
            'loan_available', 'possession_status', 'price_per_sqft',
            
            # Bidding
            'starting_bid_price', 'reserve_price', 'minimum_increment', 'bidding_enabled',
            
            # Features
            'amenities', 'custom_amenities', 'property_highlights', 'nearby_places',
            
            # Media
            'primary_image_url', 'virtual_tour_url', 'images', 'videos', 'documents',
            
            # Analytics & Meta
            'views', 'inquiries', 'created_at', 'updated_at', 'listed_by'
        ]
    
    def get_primary_image_url(self, obj):
        if obj.primary_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.primary_image.url)
            return obj.primary_image.url
        # Fallback to first image if no primary image
        first_image = obj.images.filter(is_primary=True).first() or obj.images.first()
        if first_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(first_image.image.url)
            return first_image.image.url
        return None
    
    def get_price_per_sqft(self, obj):
        price = obj.sale_price or obj.monthly_rent
        area = obj.built_up_area or obj.carpet_area or obj.super_area
        if price and area:
            return round(float(price) / area, 2)
        return None


class ListingCreateUpdateSerializer(serializers.ModelSerializer):
    """Serializer for creating/updating listings"""
    
    class Meta:
        model = Listing
        fields = [
            'title', 'description', 'listing_type', 'property_type', 'status',
            'address', 'city', 'locality', 'state', 'pincode', 'landmark',
            'latitude', 'longitude', 'built_up_area', 'carpet_area', 'plot_area', 'super_area',
            'bedrooms', 'bathrooms', 'balconies', 'floor_number', 'total_floors',
            'facing', 'furnishing', 'property_age', 'sale_price', 'monthly_rent',
            'security_deposit', 'price_negotiable', 'loan_available', 'possession_status',
            'starting_bid_price', 'reserve_price', 'minimum_increment', 'bidding_enabled',
            'amenities', 'custom_amenities', 'property_highlights', 'nearby_places',
            'primary_image', 'virtual_tour_url'
        ]
        extra_kwargs = {
            'title': {'required': True},
            'property_type': {'required': True},
            'listing_type': {'required': True},
            'address': {'required': True},
            'city': {'required': True},
            'pincode': {'required': True},
            'state': {'required': False, 'default': 'Karnataka'},
            'status': {'required': False, 'default': 'active'},
            'description': {'required': False, 'allow_blank': True},
            'locality': {'required': False, 'allow_blank': True},
            'landmark': {'required': False, 'allow_blank': True},
        }
    
    def to_internal_value(self, data):
        # Handle JSON fields that come as strings
        if isinstance(data.get('amenities'), str):
            try:
                import json
                data['amenities'] = json.loads(data['amenities'])
            except:
                data['amenities'] = []
        
        if isinstance(data.get('nearby_places'), str):
            try:
                import json
                data['nearby_places'] = json.loads(data['nearby_places'])
            except:
                data['nearby_places'] = []
                
        return super().to_internal_value(data)
    
    def create(self, validated_data):
        # Set defaults for optional fields
        validated_data.setdefault('state', 'Karnataka')
        validated_data.setdefault('status', 'active')
        validated_data.setdefault('amenities', [])
        validated_data.setdefault('custom_amenities', [])
        validated_data.setdefault('property_highlights', [])
        validated_data.setdefault('nearby_places', [])
        return super().create(validated_data)
    
    def update(self, instance, validated_data):
        return super().update(instance, validated_data)


class ListingListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for listing in property list"""
    primary_image_url = serializers.SerializerMethodField()
    price_per_sqft = serializers.SerializerMethodField()
    images = PropertyImageSerializer(many=True, read_only=True)
    videos = PropertyVideoSerializer(many=True, read_only=True)
    
    class Meta:
        model = Listing
        fields = [
            'id', 'title', 'listing_type', 'property_type', 'status',
            'address', 'city', 'locality', 'state', 'pincode', 'landmark',
            'bedrooms', 'bathrooms', 'built_up_area', 'carpet_area', 'super_area',
            'sale_price', 'monthly_rent', 'price_per_sqft', 'primary_image_url',
            'views', 'inquiries', 'created_at', 'updated_at', 'description',
            'amenities', 'nearby_places', 'latitude', 'longitude', 'virtual_tour_url',
            'facing', 'furnishing', 'property_age', 'possession_status',
            'images', 'videos'
        ]
    
    def get_primary_image_url(self, obj):
        if obj.primary_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.primary_image.url)
            return obj.primary_image.url
        # Fallback to first image
        first_image = obj.images.first()
        if first_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(first_image.image.url)
            return first_image.image.url
        return None
    
    def get_price_per_sqft(self, obj):
        price = obj.sale_price or obj.monthly_rent
        area = obj.built_up_area or obj.carpet_area or obj.super_area
        if price and area:
            return round(float(price) / area, 2)
        return None


# Backward compatibility
ListingSerializer = ListingDetailSerializer
