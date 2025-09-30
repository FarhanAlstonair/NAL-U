# Django Migration Fix for Missing Tables
# Run these commands in your Django backend directory:

"""
1. First, create and run migrations:
   python manage.py makemigrations
   python manage.py migrate

2. If that doesn't work, try these commands:
   python manage.py makemigrations realestate_backend
   python manage.py migrate realestate_backend

3. If you still get errors, create the missing table manually:
"""

# SQL to create the missing BiddingSession table
CREATE_BIDDING_SESSION_TABLE = """
CREATE TABLE IF NOT EXISTS `realestate_backend_biddingsession` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `start_time` datetime(6) NOT NULL,
  `end_time` datetime(6) NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'scheduled',
  `created_at` datetime(6) NOT NULL,
  `updated_at` datetime(6) NOT NULL,
  `listing_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `realestate_backend_biddingsession_listing_id` (`listing_id`),
  CONSTRAINT `realestate_backend_biddingsession_listing_id_fk` 
    FOREIGN KEY (`listing_id`) REFERENCES `realestate_backend_listing` (`id`) 
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
"""

# Alternative: Temporary fix by modifying the Listing model to avoid cascade delete
LISTING_MODEL_FIX = """
# In your models.py, modify any foreign key relationships to use SET_NULL instead of CASCADE:

class BiddingSession(models.Model):
    listing = models.ForeignKey(
        'Listing', 
        on_delete=models.SET_NULL,  # Change from CASCADE to SET_NULL
        null=True,  # Allow null values
        blank=True
    )
    # ... other fields
"""

print("Run the migration commands above to fix the missing table issue.")