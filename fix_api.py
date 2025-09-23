#!/usr/bin/env python
"""
Quick fix for API issues
"""
import requests
import json

def test_api():
    """Test the API endpoints"""
    try:
        # Test GET request
        print("Testing GET /api/listings/")
        response = requests.get("http://localhost:8000/api/listings/")
        print(f"Status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Success: Retrieved {len(data)} listings")
            return True
        else:
            print(f"Error: {response.text}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("Error: Cannot connect to server. Start Django server first:")
        print("cd backend && python manage.py runserver 8000")
        return False
    except Exception as e:
        print(f"Error: {e}")
        return False

def test_post():
    """Test POST request"""
    try:
        print("\nTesting POST /api/listings/")
        
        # Simple test data
        data = {
            'title': 'Test Property',
            'listing_type': 'sell',
            'property_type': 'apartment',
            'address': 'Test Address',
            'city': 'Bangalore',
            'sale_price': '5000000'
        }
        
        response = requests.post(
            "http://localhost:8000/api/listings/",
            data=data
        )
        
        print(f"Status: {response.status_code}")
        
        if response.status_code in [200, 201]:
            result = response.json()
            print(f"Success: Created listing with ID {result.get('id')}")
            return True
        else:
            print(f"Error: {response.text}")
            return False
            
    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == "__main__":
    print("=== API Test ===")
    
    if test_api():
        test_post()
    
    print("\n=== Instructions ===")
    print("1. Start Django server: cd backend && python manage.py runserver 8000")
    print("2. Start React app: npm run dev")
    print("3. Test property submission from frontend")