<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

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

usort($products, function ($a, $b) {
    return $b['datetime_submitted'] <=> $a['datetime_submitted'];
});

echo json_encode(['success' => true, 'data' => $products]);
