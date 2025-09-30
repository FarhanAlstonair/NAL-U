-- Test if documents are being stored in the database
-- Run this after creating a property with documents

-- Check if the table exists
SHOW TABLES LIKE '%propertydocument%';

-- Check the structure of the documents table
DESCRIBE realestate_backend_propertydocument;

-- Check all documents in the database
SELECT 
    id,
    listing_id,
    document_type,
    original_filename,
    custom_name,
    status,
    uploaded_at,
    file_size
FROM realestate_backend_propertydocument 
ORDER BY uploaded_at DESC;

-- Check documents for a specific property (replace 66 with actual property ID)
SELECT 
    pd.id,
    pd.document_type,
    pd.original_filename,
    pd.custom_name,
    pd.status,
    pd.uploaded_at,
    l.title as property_title
FROM realestate_backend_propertydocument pd
JOIN realestate_backend_listing l ON pd.listing_id = l.id
WHERE pd.listing_id = 66;