<?php
// Serves files uploaded from the admin (photos, videos). Reached as /uploads/<name>.
require __DIR__ . '/_lib.php';
$f = $_GET['f'] ?? '';
if (!preg_match('/^[a-f0-9]{20}\.(jpg|png|webp|mp4|webm|pdf)$/', $f, $m)) { http_response_code(404); exit; }
$path = null;
try { foreach (media_dirs() as $d) { if (is_file("$d/$f")) { $path = "$d/$f"; break; } } } catch (Throwable $e) {}
if (!$path) { http_response_code(404); header('Content-Type: text/plain'); echo 'Not found'; exit; }
$types = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'mp4' => 'video/mp4', 'webm' => 'video/webm', 'pdf' => 'application/pdf'];
$size = filesize($path); $start = 0; $end = $size - 1;
header('Content-Type: ' . $types[$m[1]]);
header('X-Content-Type-Options: nosniff');
if ($m[1] === 'pdf') header('Content-Disposition: inline; filename="certificate.pdf"');
header('Cache-Control: public, max-age=31536000, immutable');
header('Accept-Ranges: bytes');
if (isset($_SERVER['HTTP_RANGE']) && preg_match('/bytes=(\d*)-(\d*)/', $_SERVER['HTTP_RANGE'], $r) && ($r[1] !== '' || $r[2] !== '')) {
    if ($r[1] === '') { $start = max(0, $size - (int)$r[2]); } else { $start = (int)$r[1]; if ($r[2] !== '') $end = min($end, (int)$r[2]); }
    if ($start > $end || $start >= $size) { http_response_code(416); header("Content-Range: bytes */$size"); exit; }
    http_response_code(206); header("Content-Range: bytes $start-$end/$size");
}
header('Content-Length: ' . ($end - $start + 1));
$h = fopen($path, 'rb'); fseek($h, $start); $left = $end - $start + 1;
while ($left > 0 && !feof($h)) { $chunk = fread($h, min(8192 * 8, $left)); echo $chunk; $left -= strlen($chunk); }
fclose($h);
