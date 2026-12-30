<?php
// Emails contact form enquiries to the firm. Runs on any PHP 7.4+ host.
declare(strict_types=1);
header('Content-Type: application/json');

const TO = 'info@consultingedge.in';
const FROM = 'website@consultingedge.in';

function finish(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') finish(405, ['ok' => false]);

$data = json_decode((string) file_get_contents('php://input', false, null, 0, 20000), true);
if (!is_array($data)) finish(400, ['ok' => false]);

$line = function (string $key, int $max) use ($data): string {
    $value = is_string($data[$key] ?? null) ? $data[$key] : '';
    return mb_substr(trim(preg_replace('/[\r\n\t]+/', ' ', $value)), 0, $max);
};

// Bots fill the hidden field. Answer as normal and send nothing.
if ($line('website', 100) !== '') finish(200, ['ok' => true]);

$name = $line('name', 100);
$phone = $line('phone', 40);
$email = $line('email', 200);
$service = $line('service', 100);
$message = is_string($data['message'] ?? null) ? mb_substr(trim($data['message']), 0, 1000) : '';

if (mb_strlen($name) < 2 || strlen(preg_replace('/\D/', '', $phone)) < 8 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    finish(422, ['ok' => false]);
}

$body = "Name: $name\nPhone: $phone\nEmail: $email\nService: " . ($service ?: 'Not specified') . "\n\n$message\n";
$subject = '=?UTF-8?B?' . base64_encode("Website enquiry from $name") . '?=';
$sent = mail(TO, $subject, $body, [
    'From' => FROM,
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
]);
finish($sent ? 200 : 502, ['ok' => $sent]);
