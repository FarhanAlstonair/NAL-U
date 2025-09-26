from django.urls import path
from . import views
from bidding_views import enable_bidding, bidding_sessions, bidding_session_detail

urlpatterns = [
    # Listing endpoints
    path('listings/', views.ListingListCreateView.as_view(), name='listing-list-create'),
    path('listings/<int:pk>/', views.ListingDetailView.as_view(), name='listing-detail'),
    
    # Document endpoints
    path('documents/', views.DocumentListView.as_view(), name='document-list'),
    path('documents/<uuid:document_id>/download/', views.download_document, name='document-download'),
    path('documents/<uuid:document_id>/status/', views.update_document_status, name='document-status-update'),
    path('documents/stats/', views.document_stats, name='document-stats'),
    path('listings/<int:listing_id>/upload_documents/', views.upload_documents, name='upload-documents'),
    
    # Media endpoints
    path('listings/<int:listing_id>/upload_media/', views.upload_property_media, name='upload-property-media'),
    path('listings/<int:listing_id>/media/', views.get_property_media, name='get-property-media'),
    
    # Bidding endpoints
    path('properties/<int:listing_id>/enable-bidding/', enable_bidding, name='enable-bidding'),
    path('bidding-sessions/', bidding_sessions, name='bidding-sessions'),
    path('bidding-sessions/<int:session_id>/', bidding_session_detail, name='bidding-session-detail'),
]