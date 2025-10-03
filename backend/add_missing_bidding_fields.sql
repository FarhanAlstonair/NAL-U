-- Add missing bidding fields to listings table
-- Run this SQL to add the missing columns

-- Check if columns exist before adding them
SET @dbname = DATABASE();
SET @tablename = 'realestate_backend_listing';

-- Add auction_eligibility if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'auction_eligibility');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN auction_eligibility VARCHAR(100) DEFAULT NULL',
              'SELECT "auction_eligibility already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add auction_start_date if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'auction_start_date');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN auction_start_date DATE DEFAULT NULL',
              'SELECT "auction_start_date already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add auction_start_time if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'auction_start_time');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN auction_start_time TIME DEFAULT NULL',
              'SELECT "auction_start_time already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add auction_end_date if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'auction_end_date');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN auction_end_date DATE DEFAULT NULL',
              'SELECT "auction_end_date already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add auction_end_time if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'auction_end_time');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN auction_end_time TIME DEFAULT NULL',
              'SELECT "auction_end_time already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add auction_timezone if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'auction_timezone');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN auction_timezone VARCHAR(50) DEFAULT NULL',
              'SELECT "auction_timezone already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add starting_bid_amount if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'starting_bid_amount');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN starting_bid_amount DECIMAL(12,2) DEFAULT NULL',
              'SELECT "starting_bid_amount already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add bid_increment_amount if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'bid_increment_amount');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN bid_increment_amount DECIMAL(10,2) DEFAULT NULL',
              'SELECT "bid_increment_amount already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Add bidder_registration_fee if it doesn't exist
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
                   WHERE TABLE_SCHEMA = @dbname AND TABLE_NAME = @tablename AND COLUMN_NAME = 'bidder_registration_fee');
SET @sql = IF(@col_exists = 0, 
              'ALTER TABLE realestate_backend_listing ADD COLUMN bidder_registration_fee DECIMAL(10,2) DEFAULT NULL',
              'SELECT "bidder_registration_fee already exists" as message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SELECT 'All missing bidding fields have been added successfully!' as result;