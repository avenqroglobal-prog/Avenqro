<?php
// GET  -> public: returns all saved content blocks (products, markets, team, contact).
// POST -> admin only: {key, value} saves one block.
require __DIR__ . '/_lib.php';
cors();
const KEYS = ['products', 'markets', 'team', 'contact', 'gallery', 'brand', 'site'];

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $out = [];
    foreach (db()->query('SELECT k, v FROM content') as $r) {
        if (in_array($r['k'], KEYS, true)) $out[$r['k']] = json_decode($r['v'], true);
    }
    header('Cache-Control: public, max-age=30');
    respond(200, $out);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['error' => 'Method not allowed.']);

$email = require_admin();
$b = json_body();
$key = $b['key'] ?? '';
if (!in_array($key, KEYS, true) || !array_key_exists('value', $b)) respond(400, ['error' => 'Bad request.']);
$val = $b['value'];
if ($key !== 'contact' && !is_array($val)) respond(400, ['error' => 'Expected a list.']);
if (count($val) > 200) respond(400, ['error' => 'Too many items.']);
$json = json_encode($val, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
$now = gmdate('c');
$pdo = db();
$up = $pdo->prepare('UPDATE content SET v = ?, updated_at = ? WHERE k = ?');
$up->execute([$json, $now, $key]);
if ($up->rowCount() === 0) {
    $exists = $pdo->prepare('SELECT 1 FROM content WHERE k = ?'); $exists->execute([$key]);
    if (!$exists->fetch()) $pdo->prepare('INSERT INTO content (k, v, updated_at) VALUES (?, ?, ?)')->execute([$key, $json, $now]);
}
respond(200, ['ok' => true, 'saved' => $key, 'by' => $email]);
