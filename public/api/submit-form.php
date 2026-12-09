<?php
// POST /api/submit-form  (Hostinger / any PHP host)
// Forwards the website form to Google Forms and reports Google's status:
// {"ok":true,"status":200} on success, otherwise ok=false.
// Keep FORM_ID in step with formId in src/data/googleForm.js.

const FORM_ID = '1FAIpQLSedcMg5xxsGd7YUt6zmh68C9OGKmtMsG5wUpWWsDerb09mbVw';

header('Content-Type: application/json');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'status' => 405]);
    exit;
}

// Forward only Google Form answer fields (entry.123, entry.123_year, ...)
$fields = [];
foreach (explode('&', file_get_contents('php://input') ?: '') as $pair) {
    if ($pair === '') continue;
    [$key, $value] = array_pad(explode('=', $pair, 2), 2, '');
    $key = urldecode($key);
    if (preg_match('/^entry\.\d+(_year|_month|_day)?$/', $key)) {
        $fields[] = rawurlencode($key) . '=' . rawurlencode(mb_substr(urldecode($value), 0, 2000));
    }
}

$ch = curl_init('https://docs.google.com/forms/d/e/' . FORM_ID . '/formResponse');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => implode('&', $fields),
    CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_TIMEOUT => 15,
]);
curl_exec($ch);
$status = curl_errno($ch) ? 0 : (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
curl_close($ch);

$ok = $status === 200;
http_response_code($ok ? 200 : 502);
echo json_encode(['ok' => $ok, 'status' => $status]);
