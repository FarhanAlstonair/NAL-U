<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];

switch($method) {
    case 'GET':
        getProperties();
        break;
    case 'POST':
        createProperty();
        break;
    case 'OPTIONS':
        http_response_code(200);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}

function getProperties() {
    global $pdo;
    
    try {
        // Check if specific property ID is requested
        if (isset($_GET['id'])) {
            $sql = "SELECT * FROM properties WHERE id = ?";
            $stmt = $pdo->prepare($sql);
            $stmt->execute([$_GET['id']]);
            $property = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($property) {
                // Parse JSON fields
                $property['images'] = json_decode($property['images'] ?? '[]', true);
                $property['videos'] = json_decode($property['videos'] ?? '[]', true);
                $property['documents'] = json_decode($property['documents'] ?? '[]', true);
                $property['specifications'] = json_decode($property['specifications'] ?? '[]', true);
                $property['features'] = json_decode($property['features'] ?? '[]', true);
                
                echo json_encode([
                    'success' => true,
                    'data' => [$property]
                ]);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Property not found']);
            }
        } else {
            // Get all properties
            $sql = "SELECT * FROM properties ORDER BY created_at DESC";
            $stmt = $pdo->prepare($sql);
            $stmt->execute();
            $properties = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Parse JSON fields for each property
            foreach ($properties as &$property) {
                $property['images'] = json_decode($property['images'] ?? '[]', true);
                $property['videos'] = json_decode($property['videos'] ?? '[]', true);
                $property['documents'] = json_decode($property['documents'] ?? '[]', true);
                $property['specifications'] = json_decode($property['specifications'] ?? '[]', true);
                $property['features'] = json_decode($property['features'] ?? '[]', true);
            }
            
            echo json_encode([
                'success' => true,
                'data' => $properties,
                'count' => count($properties)
            ]);
        }
        
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
}

function createProperty() {
    global $pdo;
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        http_response_code(400);
        echo json_encode(['error' => 'No input data received']);
        return;
    }
    
    if (!validatePropertyInput($input)) {
        $required = ['title', 'category', 'description', 'price', 'address', 'city', 'pincode', 'locality', 'propertyAge', 'facing'];
        $missing = [];
        foreach ($required as $field) {
            if (empty($input[$field])) {
                $missing[] = $field;
            }
        }
        
        http_response_code(400);
        echo json_encode([
            'error' => 'Invalid input data', 
            'missing_fields' => $missing,
            'received_fields' => array_keys($input),
            'price_type' => gettype($input['price'] ?? 'not_set')
        ]);
        return;
    }
    
    try {
        $sql = "INSERT INTO properties (
            title, category, description, price, specifications, features,
            documents, address, city, pincode, locality, landmark,
            property_age, floor_number, total_floors, facing, coordinates,
            images, videos, image_categories
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            $input['title'],
            $input['category'],
            $input['description'],
            $input['price'],
            json_encode($input['specifications'] ?? []),
            json_encode($input['features'] ?? []),
            json_encode($input['documents'] ?? []),
            $input['address'],
            $input['city'],
            $input['pincode'],
            $input['locality'],
            $input['landmark'] ?? '',
            $input['propertyAge'],
            $input['floorNumber'] ?? '',
            $input['totalFloors'] ?? '',
            $input['facing'],
            json_encode($input['coordinates'] ?? null),
            json_encode($input['images'] ?? []),
            json_encode($input['videos'] ?? []),
            json_encode($input['imageCategories'] ?? [])
        ]);
        
        $propertyId = $pdo->lastInsertId();
        
        echo json_encode([
            'success' => true,
            'message' => 'Property created successfully',
            'property_id' => $propertyId
        ]);
        
    } catch(PDOException $e) {
        error_log('Database error: ' . $e->getMessage());
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create property', 'details' => $e->getMessage()]);
    }
}

function validatePropertyInput($input) {
    $required = ['title', 'category', 'description', 'price', 'address', 'city', 'pincode', 'locality', 'propertyAge', 'facing'];
    
    $missing = [];
    foreach ($required as $field) {
        if (!isset($input[$field]) || $input[$field] === '') {
            $missing[] = $field;
        }
    }
    
    if (!empty($missing)) {
        error_log('Missing fields: ' . implode(', ', $missing));
        return false;
    }
    
    if (!is_numeric($input['price'])) {
        error_log('Price is not numeric: ' . $input['price']);
        return false;
    }
    
    return true;
}
?>