-- Direct SQL delete from realestate_backend_listing table
-- Replace 66 with the actual property ID you want to delete

-- Delete related images first
DELETE FROM realestate_backend_propertyimage WHERE listing_id = 66;

-- Delete related videos
DELETE FROM realestate_backend_propertyvideo WHERE listing_id = 66;

-- Delete the main property
DELETE FROM realestate_backend_listing WHERE id = 66;