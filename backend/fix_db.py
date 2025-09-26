import os
import django
import sys

# Add the backend directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'realestate_backend.settings')
django.setup()

from django.db import connection

def add_missing_columns():
    with connection.cursor() as cursor:
        # List of columns to add
        columns_to_add = [
            ("auction_timezone", "VARCHAR(50) DEFAULT ''"),
            ("starting_bid_amount", "DECIMAL(12,2) NULL"),
            ("bid_increment_amount", "DECIMAL(10,2) NULL"),
            ("bidder_registration_fee", "DECIMAL(10,2) NULL"),
            ("auction_eligibility", "VARCHAR(50) DEFAULT ''"),
            ("auction_start_date", "DATE NULL"),
            ("auction_start_time", "TIME NULL"),
            ("auction_end_date", "DATE NULL"),
            ("auction_end_time", "TIME NULL"),
        ]
        
        for column_name, column_def in columns_to_add:
            try:
                cursor.execute(f"""
                    ALTER TABLE realestate_backend_listing 
                    ADD COLUMN {column_name} {column_def}
                """)
                print(f"Added {column_name} column")
            except Exception as e:
                if "Duplicate column name" in str(e):
                    print(f"{column_name} column already exists")
                else:
                    print(f"Error adding {column_name}: {e}")

if __name__ == "__main__":
    add_missing_columns()
    print("Database fix completed!")