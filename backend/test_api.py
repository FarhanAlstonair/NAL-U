import requests

# Test the media API endpoint
listing_id = 33  # Has video
url = f"http://localhost:8000/api/listings/{listing_id}/media/"

try:
    response = requests.get(url)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")

# Test another listing
listing_id = 34  # Has video
url = f"http://localhost:8000/api/listings/{listing_id}/media/"

try:
    response = requests.get(url)
    print(f"\nListing 34 Status: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")