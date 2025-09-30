from rest_framework import serializers
from .models import User, Listing, PropertyImage, PropertyVideo, PropertyDocument

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'user_role', 'mobile', 'company_name']
        extra_kwargs = {'password': {'write_only': True}}

class PropertyImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyImage
        fields = ['id', 'image', 'category', 'is_primary', 'alt_text', 'order']

class PropertyVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyVideo
        fields = ['id', 'video', 'thumbnail', 'title', 'duration', 'order']

class PropertyDocumentSerializer(serializers.ModelSerializer):
    display_name = serializers.ReadOnlyField()
    file_size_mb = serializers.ReadOnlyField()
    
    class Meta:
        model = PropertyDocument
        fields = [
            'id', 'document_type', 'custom_name', 'document', 
            'original_filename', 'file_size', 'file_size_mb', 
            'status', 'uploaded_at', 'verified_at', 'display_name'
        ]
        read_only_fields = ['uploaded_at', 'verified_at', 'file_size']

class ListingSerializer(serializers.ModelSerializer):
    images = PropertyImageSerializer(many=True, read_only=True)
    videos = PropertyVideoSerializer(many=True, read_only=True)
    documents = PropertyDocumentSerializer(many=True, read_only=True)
    listed_by_username = serializers.CharField(source='listed_by.username', read_only=True)
    primary_image = serializers.SerializerMethodField()
    
    def get_primary_image(self, obj):
        primary_img = obj.images.filter(is_primary=True).first()
        if primary_img:
            return {
                'id': primary_img.id,
                'url': primary_img.image.url,
                'alt_text': primary_img.alt_text
            }
        # If no primary image, try to get any image
        any_img = obj.images.first()
        if any_img:
            return {
                'id': any_img.id,
                'url': any_img.image.url,
                'alt_text': any_img.alt_text
            }
        # Return default image URL for properties without images
        return {
            'id': None,
            'url': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250',
            'alt_text': obj.title
        }
    
    class Meta:
        model = Listing
        fields = '__all__'
        read_only_fields = ['listed_by', 'views', 'inquiries', 'created_at', 'updated_at']

class ListingCreateSerializer(serializers.ModelSerializer):
    # Document upload fields
    property_ownership_docs = serializers.ListField(
        child=serializers.FileField(), required=False, write_only=True
    )
    building_approval_docs = serializers.ListField(
        child=serializers.FileField(), required=False, write_only=True
    )
    tax_receipt_docs = serializers.ListField(
        child=serializers.FileField(), required=False, write_only=True
    )
    noc_certificate_docs = serializers.ListField(
        child=serializers.FileField(), required=False, write_only=True
    )
    floor_plan_docs = serializers.ListField(
        child=serializers.FileField(), required=False, write_only=True
    )
    other_docs = serializers.ListField(
        child=serializers.FileField(), required=False, write_only=True
    )
    other_doc_names = serializers.ListField(
        child=serializers.CharField(), required=False, write_only=True
    )
    
    class Meta:
        model = Listing
        exclude = ['listed_by', 'views', 'inquiries']
        
    def validate(self, data):
        # Add validation for required fields based on listing type
        listing_type = data.get('listing_type')
        
        if listing_type == 'sell' and not data.get('sale_price'):
            raise serializers.ValidationError({'sale_price': 'Sale price is required for sell listings'})
            
        if listing_type == 'rent' and not data.get('monthly_rent'):
            raise serializers.ValidationError({'monthly_rent': 'Monthly rent is required for rent listings'})
            
        return data
        
    def create(self, validated_data):
        # Extract document data
        doc_fields = {
            'property_ownership_docs': validated_data.pop('property_ownership_docs', []),
            'building_approval_docs': validated_data.pop('building_approval_docs', []),
            'tax_receipt_docs': validated_data.pop('tax_receipt_docs', []),
            'noc_certificate_docs': validated_data.pop('noc_certificate_docs', []),
            'floor_plan_docs': validated_data.pop('floor_plan_docs', []),
            'other_docs': validated_data.pop('other_docs', []),
        }
        other_doc_names = validated_data.pop('other_doc_names', [])
        
        # Create listing
        listing = Listing.objects.create(**validated_data)
        
        # Create documents
        doc_type_mapping = {
            'property_ownership_docs': 'property_ownership',
            'building_approval_docs': 'building_approvals',
            'tax_receipt_docs': 'tax_receipts',
            'noc_certificate_docs': 'noc_certificates',
            'floor_plan_docs': 'floor_plans',
        }
        
        for field_name, doc_type in doc_type_mapping.items():
            for doc_file in doc_fields[field_name]:
                PropertyDocument.objects.create(
                    listing=listing,
                    document_type=doc_type,
                    document=doc_file,
                    original_filename=doc_file.name,
                    file_size=doc_file.size
                )
        
        # Handle other documents with custom names
        for i, doc_file in enumerate(doc_fields['other_docs']):
            custom_name = other_doc_names[i] if i < len(other_doc_names) else f"Other Document {i+1}"
            PropertyDocument.objects.create(
                listing=listing,
                document_type='other',
                custom_name=custom_name,
                document=doc_file,
                original_filename=doc_file.name,
                file_size=doc_file.size
            )
        
        return listing