#!/usr/bin/env python
"""
Test script to verify API is working and returning proper data
"""
import requests
import json

def test_api():
    try:
        # Test listings endpoint
        print("Testing API endpoint...")
        response = requests.get('http://localhost:8000/api/listings/')
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ API working! Found {len(data)} listings")
            
            if data:
                first_listing = data[0]
                print(f"\nFirst listing details:")
                print(f"- ID: {first_listing.get('id')}")
                print(f"- Title: {first_listing.get('title')}")
                print(f"- Photo: {first_listing.get('photo')}")
                print(f"- Images: {len(first_listing.get('images', []))} images")
                print(f"- Documents: {len(first_listing.get('documents', []))} documents")
                print(f"- Owner Name: {first_listing.get('owner_name')}")
                print(f"- Mobile: {first_listing.get('mobile')}")
                print(f"- Email: {first_listing.get('email')}")
                print(f"- Amenities: {len(first_listing.get('amenities', []))} amenities")
                print(f"- Features: {len(first_listing.get('features', []))} features")
                print(f"- Highlights: {len(first_listing.get('highlights', []))} highlights")
            else:
                print("⚠️ No listings found in database")
                
        else:
            print(f"❌ API Error: {response.status_code}")
            print(response.text)
            
    except Exception as e:
        print(f"❌ Connection Error: {e}")
        print("Make sure Django server is running on http://localhost:8000")

if __name__ == '__main__':
    test_api()