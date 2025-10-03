#!/usr/bin/env python
"""
Script to fix Django migration conflicts and add UrgentSale model
"""

import os
import sys
import django
from django.core.management import execute_from_command_line

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set Django settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')

# Setup Django
django.setup()

from django.db import connection
from django.core.management.commands.migrate import Command as MigrateCommand

def reset_migrations():
    """Reset migrations to clean state"""
    print("Resetting migrations...")
    
    # Delete migration files except __init__.py
    migrations_dir = 'realestate_backend/migrations'
    for filename in os.listdir(migrations_dir):
        if filename.endswith('.py') and filename != '__init__.py':
            filepath = os.path.join(migrations_dir, filename)
            os.remove(filepath)
            print(f"Deleted {filepath}")
    
    # Clear migration records from database
    with connection.cursor() as cursor:
        cursor.execute("DELETE FROM django_migrations WHERE app = 'realestate_backend'")
        print("Cleared migration records from database")

def create_fresh_migrations():
    """Create fresh migrations"""
    print("Creating fresh migrations...")
    execute_from_command_line(['manage.py', 'makemigrations', 'realestate_backend'])

def apply_migrations():
    """Apply migrations"""
    print("Applying migrations...")
    execute_from_command_line(['manage.py', 'migrate'])

if __name__ == '__main__':
    try:
        reset_migrations()
        create_fresh_migrations()
        apply_migrations()
        print("Migration fix completed successfully!")
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)