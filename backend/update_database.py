#!/usr/bin/env python
"""
Run this script to update your database with all ListingForm fields
"""
import os
import sys
import django

# Add the backend directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set Django settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')
django.setup()

from django.core.management import execute_from_command_line

if __name__ == '__main__':
    print("Creating migrations for updated models...")
    execute_from_command_line(['manage.py', 'makemigrations'])
    
    print("Applying migrations to database...")
    execute_from_command_line(['manage.py', 'migrate'])
    
    print("Database updated successfully!")
    print("All ListingForm fields are now stored in the database.")