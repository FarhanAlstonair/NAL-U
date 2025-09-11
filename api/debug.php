<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

$input = json_decode(file_get_contents('php://input'), true);

echo json_encode([
    'debug' => true,
    'method' => $_SERVER['REQUEST_METHOD'],
    'input_received' => $input ? true : false,
    'input_keys' => $input ? array_keys($input) : [],
    'required_fields' => ['title', 'category', 'description', 'price', 'address', 'city', 'pincode', 'locality', 'propertyAge', 'facing'],
    'missing_fields' => []
]);
?>