-- Create NAL-DATABASE
DROP DATABASE IF EXISTS `NAL-DATABASE`;
CREATE DATABASE `NAL-DATABASE`;
USE `NAL-DATABASE`;

-- Create properties table
CREATE TABLE properties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(15,2) NOT NULL,
    specifications JSON,
    features JSON,
    documents JSON,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    locality VARCHAR(100) NOT NULL,
    landmark VARCHAR(255),
    property_age VARCHAR(50) NOT NULL,
    floor_number VARCHAR(20),
    total_floors VARCHAR(20),
    facing VARCHAR(20) NOT NULL,
    coordinates JSON,
    images JSON,
    videos JSON,
    image_categories JSON,
    status ENUM('active', 'inactive', 'sold') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);