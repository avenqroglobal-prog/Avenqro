<?php
// Shared helpers for the Avenqro API. Secrets live in avenqro-config.php, OUTSIDE public_html.
declare(strict_types=1);

function cfg(): array {
    static $c = null;
    if ($c !== null) return $c;
    $dir = __DIR__;
    for ($i = 0; $i < 6; $i++) {
        $dir = dirname($dir);
        $f = $dir . '/avenqro-config.php';
        if (is_file($f)) { $c = require $f; return $c; }
    }
    respond(500, ['error' => 'Server config file avenqro-config.php not found.']);
}

function respond(int $code, array $data): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function cors(): void {
    // Same-origin in production; allow the listed origins (e.g. local dev) if configured.
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = cfg()['ALLOWED_ORIGINS'] ?? [];
    if ($origin !== '' && in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Headers: Authorization, Content-Type');
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
}

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = cfg();
    $dsn = $c['DB_DSN'] ?? ('mysql:host=' . ($c['DB_HOST'] ?? 'localhost') . ';dbname=' . $c['DB_NAME'] . ';charset=utf8mb4');
    try {
        $pdo = new PDO($dsn, $c['DB_USER'] ?? null, $c['DB_PASS'] ?? null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    } catch (Throwable $e) {
        respond(500, ['error' => 'Database connection failed. Check avenqro-config.php.']);
    }
    $sqlite = str_starts_with($dsn, 'sqlite');
    $pk = $sqlite ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT AUTO_INCREMENT PRIMARY KEY';
    $txt = $sqlite ? 'TEXT' : 'LONGTEXT';
    $pdo->exec("CREATE TABLE IF NOT EXISTS content (k VARCHAR(40) PRIMARY KEY, v $txt NOT NULL, updated_at VARCHAR(30) NOT NULL)");
    $pdo->exec("CREATE TABLE IF NOT EXISTS enquiries (id $pk, created_at VARCHAR(30) NOT NULL, name VARCHAR(160), company VARCHAR(160), email VARCHAR(160), phone VARCHAR(60), product VARCHAR(120), country VARCHAR(120), quantity VARCHAR(60), shipping VARCHAR(60), message $txt, status VARCHAR(20) NOT NULL DEFAULT 'New', ip VARCHAR(64))");
    return $pdo;
}

function b64url_decode(string $s): string {
    return base64_decode(strtr($s, '-_', '+/') . str_repeat('=', (4 - strlen($s) % 4) % 4)) ?: '';
}

// Firebase ID tokens are RS256 JWTs signed by Google. We verify the signature and claims here.
function google_certs(): array {
    $c = cfg();
    if (!empty($c['TEST_CERTS'])) return $c['TEST_CERTS']; // used only by automated tests
    $cache = sys_get_temp_dir() . '/avenqro_fb_certs.json';
    if (is_file($cache) && filemtime($cache) > time() - 3600) {
        $j = json_decode((string)file_get_contents($cache), true);
        if (is_array($j) && $j) return $j;
    }
    $url = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
    $ctx = stream_context_create(['http' => ['timeout' => 8]]);
    $raw = @file_get_contents($url, false, $ctx);
    if ($raw === false && function_exists('curl_init')) {
        $ch = curl_init($url); curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8]);
        $raw = curl_exec($ch); curl_close($ch);
    }
    $j = json_decode((string)$raw, true);
    if (!is_array($j) || !$j) respond(503, ['error' => 'Could not reach Google to verify login.']);
    @file_put_contents($cache, json_encode($j));
    return $j;
}

function require_admin(): string {
    $h = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if ($h === '' && function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) if (strtolower($k) === 'authorization') $h = $v;
    }
    if (!preg_match('/^Bearer\s+(\S+)$/', $h, $m)) respond(401, ['error' => 'Please sign in.']);
    $parts = explode('.', $m[1]);
    if (count($parts) !== 3) respond(401, ['error' => 'Invalid token.']);
    $head = json_decode(b64url_decode($parts[0]), true);
    $claims = json_decode(b64url_decode($parts[1]), true);
    $sig = b64url_decode($parts[2]);
    if (!is_array($head) || !is_array($claims) || ($head['alg'] ?? '') !== 'RS256' || empty($head['kid'])) respond(401, ['error' => 'Invalid token.']);
    $certs = google_certs();
    $cert = $certs[$head['kid']] ?? null;
    if (!$cert) respond(401, ['error' => 'Unknown signing key. Sign in again.']);
    $pub = openssl_pkey_get_public($cert);
    if (!$pub || openssl_verify($parts[0] . '.' . $parts[1], $sig, $pub, OPENSSL_ALGO_SHA256) !== 1) respond(401, ['error' => 'Bad token signature.']);
    $pid = cfg()['FIREBASE_PROJECT_ID'];
    $now = time();
    if (($claims['aud'] ?? '') !== $pid || ($claims['iss'] ?? '') !== 'https://securetoken.google.com/' . $pid) respond(401, ['error' => 'Token is for another project.']);
    if (($claims['exp'] ?? 0) < $now || ($claims['iat'] ?? 0) > $now + 300 || empty($claims['sub'])) respond(401, ['error' => 'Session expired. Sign in again.']);
    $email = strtolower((string)($claims['email'] ?? ''));
    if ($email === '' || empty($claims['email_verified'])) respond(403, ['error' => 'Email not verified.']);
    $admins = array_map('strtolower', cfg()['ADMIN_EMAILS'] ?? []);
    if (!in_array($email, $admins, true)) respond(403, ['error' => 'Not authorised: ' . $email]);
    return $email;
}

function json_body(int $maxBytes = 1000000): array {
    $raw = file_get_contents('php://input');
    if ($raw === false || strlen($raw) > $maxBytes) respond(413, ['error' => 'Request too large.']);
    $j = json_decode($raw, true);
    if (!is_array($j)) respond(400, ['error' => 'Invalid JSON.']);
    return $j;
}


// ---- Uploaded files -------------------------------------------------------
// Files are stored OUTSIDE public_html so a redeploy of the site can never delete them,
// and are served through /api/media.php (reached as /uploads/<name> by the rewrite in .htaccess).
function media_primary_dir(): string {
    $docroot = realpath(dirname(__DIR__)) ?: dirname(__DIR__);
    $cfgDir = cfg()['UPLOAD_DIR'] ?? '';
    if ($cfgDir !== '') {
        $real = realpath($cfgDir) ?: rtrim($cfgDir, '/');
        $inside = strpos($real . '/', $docroot . '/') === 0;   // inside public_html would be wiped by deploys
        if (!$inside) return rtrim($cfgDir, '/');
    }
    return dirname($docroot) . '/avenqro-uploads';
}
function media_dirs(): array {
    $docroot = dirname(__DIR__);
    $dirs = [media_primary_dir(), $docroot . '/uploads'];   // second = older uploads, if any survive
    $cfgDir = cfg()['UPLOAD_DIR'] ?? '';
    if ($cfgDir !== '') $dirs[] = rtrim($cfgDir, '/');
    return array_values(array_unique($dirs));
}
