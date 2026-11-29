<?php
// POST (public)  -> saves a quote request from the website form.
// GET  (admin)   -> lists enquiries.   POST {action:'status'|'delete'} (admin) -> manage them.
require __DIR__ . '/_lib.php';
cors();
$pdo = db();
$m = $_SERVER['REQUEST_METHOD'];

if ($m === 'GET') {
    require_admin();
    respond(200, ['items' => $pdo->query('SELECT * FROM enquiries ORDER BY id DESC LIMIT 1000')->fetchAll()]);
}
if ($m !== 'POST') respond(405, ['error' => 'Method not allowed.']);

$b = json_body(20000);
$action = $b['action'] ?? 'create';

if ($action === 'status' || $action === 'delete') {
    require_admin();
    $id = (int)($b['id'] ?? 0);
    if ($action === 'delete') { $pdo->prepare('DELETE FROM enquiries WHERE id = ?')->execute([$id]); respond(200, ['ok' => true]); }
    $st = $b['status'] ?? '';
    if (!in_array($st, ['New', 'Replied', 'Closed'], true)) respond(400, ['error' => 'Bad status.']);
    $pdo->prepare('UPDATE enquiries SET status = ? WHERE id = ?')->execute([$st, $id]);
    respond(200, ['ok' => true]);
}

// Public create. Honeypot + simple per-IP limit keep spam down.
if (!empty($b['website'])) respond(200, ['ok' => true]);
$clip = fn($k, $n) => mb_substr(trim((string)($b[$k] ?? '')), 0, $n);
$name = $clip('name', 160); $email = $clip('email', 160); $msg = $clip('message', 4000);
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(400, ['error' => 'Name and a valid email are required.']);
$ip = substr($_SERVER['REMOTE_ADDR'] ?? '', 0, 64);
$since = gmdate('c', time() - 3600);
$cnt = $pdo->prepare('SELECT COUNT(*) FROM enquiries WHERE ip = ? AND created_at > ?'); $cnt->execute([$ip, $since]);
if ((int)$cnt->fetchColumn() >= 8) respond(429, ['error' => 'Too many requests. Please try again later.']);
$pdo->prepare('INSERT INTO enquiries (created_at, name, company, email, phone, product, country, quantity, shipping, message, ip) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
    ->execute([gmdate('c'), $name, $clip('company', 160), $email, $clip('phone', 60), $clip('product', 120), $clip('country', 120), $clip('quantity', 60), $clip('shipping', 60), $msg, $ip]);

// Best-effort email alert to the company inbox (ignored if the host blocks mail()).
$to = cfg()['NOTIFY_EMAIL'] ?? (cfg()['ADMIN_EMAILS'][0] ?? '');
if ($to !== '' && function_exists('mail')) {
    $body = "New quote request\n\nName: $name\nCompany: " . $clip('company', 160) . "\nEmail: $email\nPhone: " . $clip('phone', 60) .
        "\nProduct: " . $clip('product', 120) . "\nCountry: " . $clip('country', 120) . "\nQuantity: " . $clip('quantity', 60) .
        "\nShipping: " . $clip('shipping', 60) . "\n\n$msg\n";
    $subject = '=?UTF-8?B?' . base64_encode('New quote request: ' . $clip('product', 120)) . '?=';
    @mail($to, $subject, $body, 'Content-Type: text/plain; charset=UTF-8' . "\r\n" . 'Reply-To: ' . $email);
}
respond(200, ['ok' => true]);
