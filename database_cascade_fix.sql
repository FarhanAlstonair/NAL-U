-- SQL Script to Fix Cascade Deletion for Property Management
-- Run this in your MySQL database to ensure proper foreign key constraints

-- First, check existing tables
SHOW TABLES LIKE '%realestate_backend%';

-- Fix foreign key constraints for images table
ALTER TABLE `realestate_backend_propertyimage` 
DROP FOREIGN KEY IF EXISTS `realestate_backend_propertyimage_listing_id_fk`;

ALTER TABLE `realestate_backend_propertyimage` 
ADD CONSTRAINT `realestate_backend_propertyimage_listing_id_fk` 
FOREIGN KEY (`listing_id`) REFERENCES `realestate_backend_listing` (`id`) 
ON DELETE CASCADE ON UPDATE CASCADE;

-- Fix foreign key constraints for videos table  
ALTER TABLE `realestate_backend_propertyvideo` 
DROP FOREIGN KEY IF EXISTS `realestate_backend_propertyvideo_listing_id_fk`;

ALTER TABLE `realestate_backend_propertyvideo` 
ADD CONSTRAINT `realestate_backend_propertyvideo_listing_id_fk` 
FOREIGN KEY (`listing_id`) REFERENCES `realestate_backend_listing` (`id`) 
ON DELETE CASCADE ON UPDATE CASCADE;

-- Remove problematic bidding session table if it exists and causes issues
DROP TABLE IF EXISTS `realestate_backend_biddingsession`;

-- Test deletion (replace 66 with actual property ID you want to test)
-- DELETE FROM `realestate_backend_listing` WHERE `id` = 66;

-- Verify the structure
SHOW CREATE TABLE `realestate_backend_listing`;
SHOW CREATE TABLE `realestate_backend_propertyimage`;
SHOW CREATE TABLE `realestate_backend_propertyvideo`;