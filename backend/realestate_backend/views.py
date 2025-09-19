from rest_framework import status, viewsets, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import (
    UserRegistrationSerializer,
    UserLoginSerializer,
    UserSerializer,
    ListingSerializer
)
from .models import User, Listing


@api_view(['GET'])
@permission_classes([AllowAny])
def api_root(request):
    return Response({
        'message': 'Real Estate Backend API',
        'version': '1.0',
        'endpoints': {
            'register': '/api/register/',
            'login': '/api/login/',
            'listings': '/api/listings/',
        }
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': 'User registered successfully',
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    serializer = UserLoginSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.validated_data['user']
        refresh = RefreshToken.for_user(user)
        return Response({
            'message': 'Login successful',
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_200_OK)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Listings API
class ListingViewSet(viewsets.ModelViewSet):
    queryset = Listing.objects.all().order_by('-created_at')
    serializer_class = ListingSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        # Create anonymous user or use a default user
        if self.request.user.is_authenticated:
            serializer.save(listed_by=self.request.user)
        else:
            # Create or get anonymous user
            anonymous_user, created = User.objects.get_or_create(
                username='anonymous',
                defaults={'user_role': 'seller'}
            )
            serializer.save(listed_by=anonymous_user)

    def get_queryset(self):
        # Return all listings for anonymous users
        if not self.request.user.is_authenticated:
            return Listing.objects.all().order_by('-created_at')
        # Agents, sellers, admins see only their own listings
        if self.request.user.user_role in ['agent', 'seller', 'admin']:
            return Listing.objects.filter(listed_by=self.request.user).order_by('-created_at')
        # Buyers see all listings
        return Listing.objects.all().order_by('-created_at')
