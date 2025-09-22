from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User, Listing, PropertyDocument, ContactInquiry


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = [
            'username', 'email', 'password', 'confirm_password', 'first_name', 
            'last_name', 'mobile', 'user_role', 'has_agency', 'agency_name', 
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
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'mobile', 'user_role']


class PropertyDocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyDocument
        fields = ['name', 'file_url', 'file_size', 'file_type', 'document_type']

class ContactInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactInquiry
        fields = ['property', 'name', 'email', 'phone', 'message']


class ListingSerializer(serializers.ModelSerializer):
    listed_by = UserSerializer(read_only=True)
    documents = PropertyDocumentSerializer(many=True, read_only=True)
    photo = serializers.ImageField(required=False)

    class Meta:
        model = Listing
        fields = '__all__'
        
    def create(self, validated_data):
        print(f"Creating listing with data: {validated_data}")
        if 'photo' in validated_data:
            print(f"Photo field present: {validated_data['photo']}")
        return super().create(validated_data)
