# Generated Django migration to add missing bidding fields
# Run: python manage.py makemigrations --empty realestate_backend
# Then replace the content with this migration

from django.db import migrations, models

class Migration(migrations.Migration):

    dependencies = [
        ('realestate_backend', '0008_auto_20251003_1636'),  # Update this to your latest migration
    ]

    operations = [
        # Add missing bidding fields that don't exist in your current schema
        migrations.RunSQL(
            """
            -- Add auction_eligibility if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS auction_eligibility VARCHAR(100) DEFAULT NULL;
            
            -- Add auction_start_date if it doesn't exist  
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS auction_start_date DATE DEFAULT NULL;
            
            -- Add auction_start_time if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS auction_start_time TIME DEFAULT NULL;
            
            -- Add auction_end_date if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS auction_end_date DATE DEFAULT NULL;
            
            -- Add auction_end_time if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS auction_end_time TIME DEFAULT NULL;
            
            -- Add auction_timezone if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS auction_timezone VARCHAR(50) DEFAULT NULL;
            
            -- Add starting_bid_amount if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS starting_bid_amount DECIMAL(12,2) DEFAULT NULL;
            
            -- Add bid_increment_amount if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS bid_increment_amount DECIMAL(10,2) DEFAULT NULL;
            
            -- Add bidder_registration_fee if it doesn't exist
            ALTER TABLE realestate_backend_listing 
            ADD COLUMN IF NOT EXISTS bidder_registration_fee DECIMAL(10,2) DEFAULT NULL;
            """,
            reverse_sql="""
            -- Remove the added columns (for rollback)
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS auction_eligibility;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS auction_start_date;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS auction_start_time;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS auction_end_date;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS auction_end_time;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS auction_timezone;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS starting_bid_amount;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS bid_increment_amount;
            ALTER TABLE realestate_backend_listing DROP COLUMN IF EXISTS bidder_registration_fee;
            """
        ),
    ]