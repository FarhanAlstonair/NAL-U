import os
import django
import sys

# Add the backend directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')
django.setup()

from realestate_backend.models import PropertyVideo, Listing

# Check videos in database
videos = PropertyVideo.objects.all()
print(f"Total videos in database: {videos.count()}")

for video in videos[:5]:
    print(f"Video ID: {video.id}")
    print(f"Listing ID: {video.listing.id}")
    print(f"Video URL: {video.video.url}")
    print(f"Title: {video.title}")
    print("---")

# Check listings with videos
listings_with_videos = Listing.objects.filter(videos__isnull=False).distinct()
print(f"\nListings with videos: {listings_with_videos.count()}")

for listing in listings_with_videos[:3]:
    print(f"Listing: {listing.title} (ID: {listing.id})")
    video_count = listing.videos.count()
    print(f"Videos: {video_count}")
    for video in listing.videos.all():
        print(f"  - {video.video.url}")
    print("---")