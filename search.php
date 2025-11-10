<?php
// search.php
// Endpoint simple para buscar en data.json por el parámetro `q`.
// Devuelve JSON: { "empleos": [ ... ] }

header('Content-Type: application/json; charset=utf-8');

$dataFile = __DIR__ . DIRECTORY_SEPARATOR . 'data.json';
if (!file_exists($dataFile)) {
    http_response_code(500);
    echo json_encode(['error' => 'data.json no encontrado']);
    exit;
}

$raw = file_get_contents($dataFile);
$json = json_decode($raw, true);
$items = [];
if (isset($json['empleos']) && is_array($json['empleos'])) {
    $items = $json['empleos'];
}

$q = isset($_GET['q']) ? trim($_GET['q']) : '';
if ($q === '') {
    echo json_encode(['empleos' => $items]);
    exit;
}

$qLower = mb_strtolower($q, 'UTF-8');
$results = array_filter($items, function($e) use ($qLower) {
    $hay = '';
    if (isset($e['categoria'])) $hay .= ' ' . $e['categoria'];
    if (isset($e['descripcion'])) $hay .= ' ' . $e['descripcion'];
    if (isset($e['empresa'])) $hay .= ' ' . $e['empresa'];
    $hay = mb_strtolower($hay, 'UTF-8');
    return mb_stripos($hay, $qLower, 0, 'UTF-8') !== false;
});

// Reindex results
$results = array_values($results);

echo json_encode(['empleos' => $results]);
exit;
?>
