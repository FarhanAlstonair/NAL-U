#!/usr/bin/env python
"""
Simple test script to verify API endpoints
"""
import os
import sys
import django
import requests
import json

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')
django.setup()

from realestate_backend.models import Listing, User

def test_database():
    try:
        user_count = User.objects.count()
        listing_count = Listing.objects.count()
        print(f"Database OK - Users: {user_count}, Listings: {listing_count}")
        return True
    except Exception as e:
        print(f"Database Error: {e}")
        return False

def test_api():
    try:
        response = requests.get("http://localhost:8000/api/listings/", timeout=5)
        print(f"GET listings - Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"Retrieved {len(data)} listings")
        else:
            print(f"Error: {response.text}")
    except requests.exceptions.ConnectionError:
        print("Cannot connect to server. Start Django server first.")
    except Exception as e:
        print(f"API Error: {e}")

if __name__ == "__main__":
    print("Testing API...")
    test_database()
    test_api()
    print("Done.")