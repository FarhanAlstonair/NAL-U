from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from .views import register, login, ListingViewSet, api_root

router = DefaultRouter()
router.register(r'listings', ListingViewSet, basename='listing')

urlpatterns = [
    path('', api_root, name='api_root'),
    path('api/register/', register, name='register'),
    path('api/login/', login, name='login'),
    path('api/', include(router.urls)),  # adds /api/listings/ endpoints
]

# Serve media files during development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
