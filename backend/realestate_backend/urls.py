from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import register, login, ListingViewSet

router = DefaultRouter()
router.register(r'listings', ListingViewSet, basename='listing')

urlpatterns = [
    path('api/register/', register, name='register'),
    path('api/login/', login, name='login'),
    path('api/', include(router.urls)),  # adds /api/listings/ endpoints
]
