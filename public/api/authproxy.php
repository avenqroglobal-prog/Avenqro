<?php
// Lets Google sign-in run on your own domain: /__/auth/* and /__/firebase/* are fetched from Firebase
// and served as if they lived here, so the popup says "avenqroglobalexportsandimports.com".
require __DIR__ . '/_lib.php';
$path = (string)($_GET['p'] ?? '');
if (!preg_match('#^__/(auth|firebase)/[A-Za-z0-9._/-]*$#', $path) || strpos($path, '..') !== false) { http_response_code(404); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') { http_response_code(405); exit; }
$c = cfg();
$pid = (string)($c['FIREBASE_PROJECT_ID'] ?? '');
$base = rtrim((string)($c['AUTH_UPSTREAM'] ?? ('https://' . $pid . '.firebaseapp.com')), '/');
if ($pid === '' && empty($c['AUTH_UPSTREAM'])) { http_response_code(500); exit; }
$qs = $_GET; unset($qs['p']);
$url = $base . '/' . $path . ($qs ? '?' . http_build_query($qs) : '');

// small file cache (1 hour); a stale copy is used if Firebase is unreachable
$cacheDir = sys_get_temp_dir() . '/avenqro-authproxy';
@mkdir($cacheDir, 0700, true);
$cf = $cacheDir . '/' . sha1($url);
$fresh = is_file($cf) && (time() - filemtime($cf) < 3600);
$hit = null;
if ($fresh) $hit = json_decode((string)file_get_contents($cf), true);
if (!$hit) {
    $body = false; $type = 'text/html; charset=utf-8'; $code = 0;
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 10, CURLOPT_ENCODING => '', CURLOPT_USERAGENT => 'avenqro-authproxy']);
        $body = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $t = curl_getinfo($ch, CURLINFO_CONTENT_TYPE); if ($t) $type = $t; curl_close($ch);
    } else {
        $ctx = stream_context_create(['http' => ['timeout' => 10, 'ignore_errors' => true, 'header' => "User-Agent: avenqro-authproxy\r\n"]]);
        $body = @file_get_contents($url, false, $ctx); $code = 200;
        foreach (($http_response_header ?? []) as $h) {
            if (preg_match('#^HTTP/\S+ (\d+)#', $h, $m)) $code = (int)$m[1];
            if (stripos($h, 'Content-Type:') === 0) $type = trim(substr($h, 13));
        }
    }
    if ($body !== false && $code === 200) {
        $hit = ['type' => $type, 'body' => base64_encode($body)];
        @file_put_contents($cf, json_encode($hit));
    } elseif (is_file($cf)) {
        $hit = json_decode((string)file_get_contents($cf), true);   // stale is better than broken
    }
}
if (!$hit) { http_response_code(502); header('Content-Type: text/plain'); echo 'Sign-in helper unavailable.'; exit; }
header('Content-Type: ' . $hit['type']);
header('Cache-Control: public, max-age=300');
echo base64_decode($hit['body']);
