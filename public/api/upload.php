<?php
// Admin-only image upload. Saves into public_html/uploads and returns the public URL.
require __DIR__ . '/_lib.php';
cors();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['error' => 'Method not allowed.']);
require_admin();
$c = cfg();
$max = (int)($c['MAX_UPLOAD_MB'] ?? 5) * 1024 * 1024;
$f = $_FILES['file'] ?? null;
if (!$f || $f['error'] !== UPLOAD_ERR_OK) respond(400, ['error' => 'No file received (or it is larger than the server allows).']);
if ($f['size'] > $max) respond(413, ['error' => 'Image is too large.']);
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
$ext = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'][$mime] ?? null;
if (!$ext || @getimagesize($f['tmp_name']) === false) respond(415, ['error' => 'Only JPG, PNG or WebP images are allowed.']);
$dir = $c['UPLOAD_DIR'] ?? (dirname(__DIR__) . '/uploads');
if (!is_dir($dir) && !@mkdir($dir, 0755, true)) respond(500, ['error' => 'Cannot create the uploads folder.']);
// Never allow scripts to run from the uploads folder.
$ht = $dir . '/.htaccess';
if (!is_file($ht)) @file_put_contents($ht, "Options -Indexes -ExecCGI\nRemoveHandler .php .phtml .phar\n<FilesMatch \"\\.(php|phtml|phar|pl|cgi)$\">\n  Require all denied\n</FilesMatch>\n");
$name = bin2hex(random_bytes(10)) . '.' . $ext;
if (!move_uploaded_file($f['tmp_name'], $dir . '/' . $name) && !@rename($f['tmp_name'], $dir . '/' . $name)) respond(500, ['error' => 'Could not save the image.']);
$base = rtrim($c['UPLOAD_URL'] ?? ((isset($_SERVER['HTTPS']) ? 'https' : 'http') . '://' . $_SERVER['HTTP_HOST'] . '/uploads'), '/');
respond(200, ['ok' => true, 'url' => $base . '/' . $name]);
