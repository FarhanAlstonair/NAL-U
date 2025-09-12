-- Real Estate Database Schema
-- Database: realestate_db

CREATE DATABASE IF NOT EXISTS realestate_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE realestate_db;

-- Main User Table
CREATE TABLE realestate_backend_user (
    -- Primary Key
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    
    -- Authentication Fields
    username VARCHAR(150) NOT NULL UNIQUE,
    email VARCHAR(254) NOT NULL DEFAULT '',
    password VARCHAR(128) NOT NULL,
    
    -- Basic User Info
    first_name VARCHAR(150) NOT NULL DEFAULT '',
    last_name VARCHAR(150) NOT NULL DEFAULT '',
    mobile VARCHAR(15) NOT NULL DEFAULT '',
    user_role VARCHAR(10) NOT NULL, -- 'buyer', 'seller', 'agent'
    
    -- Django System Fields
    last_login DATETIME(6) NULL,
    is_superuser BOOLEAN NOT NULL DEFAULT FALSE,
    is_staff BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    date_joined DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    
    -- Agent-Specific Fields
    has_agency VARCHAR(3) NOT NULL DEFAULT '', -- 'yes', 'no'
    agency_name VARCHAR(200) NOT NULL DEFAULT '',
    rera_number VARCHAR(100) NOT NULL DEFAULT '',
    experience INT NULL,
    specialization VARCHAR(50) NOT NULL DEFAULT '', -- 'rentals', 'sales', 'luxury'
    office_address TEXT NOT NULL,
    areas_of_operation TEXT NOT NULL,
    property_types JSON NULL, -- ["residential", "commercial", "land"]
    website VARCHAR(200) NOT NULL DEFAULT '',
    profile_photo VARCHAR(100) NOT NULL DEFAULT ''
);

-- Indexes for Performance
CREATE INDEX idx_username ON realestate_backend_user(username);
CREATE INDEX idx_email ON realestate_backend_user(email);
CREATE INDEX idx_mobile ON realestate_backend_user(mobile);
CREATE INDEX idx_user_role ON realestate_backend_user(user_role);
CREATE INDEX idx_is_active ON realestate_backend_user(is_active);

-- Sample Data
INSERT INTO realestate_backend_user (
    username, email, password, first_name, last_name, mobile, user_role, date_joined
) VALUES 
('buyer@example.com', 'buyer@example.com', 'pbkdf2_sha256$sample', 'John', 'Doe', '9876543210', 'buyer', NOW()),
('seller@example.com', 'seller@example.com', 'pbkdf2_sha256$sample', 'Jane', 'Smith', '9876543211', 'seller', NOW()),
('agent@example.com', 'agent@example.com', 'pbkdf2_sha256$sample', 'Mike', 'Johnson', '9876543212', 'agent', NOW());

-- Update agent with professional details
UPDATE realestate_backend_user 
SET 
    has_agency = 'yes',
    agency_name = 'Prime Properties',
    rera_number = 'RERA123456',
    experience = 5,
    specialization = 'luxury',
    office_address = 'Mumbai, Maharashtra',
    areas_of_operation = 'Mumbai, Pune, Nashik',
    property_types = '["residential", "commercial"]'
WHERE username = 'agent@example.com';