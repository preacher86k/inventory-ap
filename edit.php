<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON input']);
    exit;
}

$id = $input['id'] ?? null;
$productName = trim($input['product_name'] ?? '');
$quantity = $input['quantity'] ?? null;
$price = $input['price'] ?? null;

$errors = [];

if (!$id || !is_numeric($id)) {
    $errors[] = 'Valid product ID is required.';
}

if ($productName === '') {
    $errors[] = 'Product name is required.';
}

if ($quantity === null || $quantity === '' || !is_numeric($quantity)) {
    $errors[] = 'Quantity must be a numeric value.';
} elseif ($quantity < 0) {
    $errors[] = 'Quantity cannot be negative.';
}

if ($price === null || $price === '' || !is_numeric($price)) {
    $errors[] = 'Price must be a numeric value.';
} elseif ($price < 0) {
    $errors[] = 'Price cannot be negative.';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => implode(' ', $errors)]);
    exit;
}

$dataFile = __DIR__ . '/data/products.json';

$products = [];
if (file_exists($dataFile)) {
    $contents = file_get_contents($dataFile);
    if ($contents !== false && $contents !== '') {
        $decoded = json_decode($contents, true);
        if (is_array($decoded)) {
            $products = $decoded;
        }
    }
}

$found = false;
foreach ($products as &$product) {
    if ((int) $product['id'] === (int) $id) {
        $product['product_name'] = $productName;
        $product['quantity'] = (int) $quantity;
        $product['price'] = round((float) $price, 2);
        $product['total_value'] = round((int) $quantity * (float) $price, 2);
        $product['datetime_submitted'] = date('Y-m-d H:i:s');
        $found = true;
        break;
    }
}
unset($product);

if (!$found) {
    http_response_code(404);
    echo json_encode(['success' => false, 'error' => 'Product not found.']);
    exit;
}

$written = file_put_contents($dataFile, json_encode($products, JSON_PRETTY_PRINT));

if ($written === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Failed to save data.']);
    exit;
}

$updatedItem = null;
foreach ($products as $p) {
    if ((int) $p['id'] === (int) $id) {
        $updatedItem = $p;
        break;
    }
}
echo json_encode(['success' => true, 'item' => $updatedItem]);
