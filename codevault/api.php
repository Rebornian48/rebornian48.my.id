<?php
/* CodeVault API
   - GET is public (read-only snippet feed).
   - POST / PUT / DELETE require a write token (header: X-Auth-Token).
     The token comes from the CODEVAULT_TOKEN env var, or from config.php
     (see config.sample.php). If no token is configured, writes are
     disabled (fail-closed) so the API can never be written to anonymously.
*/

// ---- CORS: strict allowlist (no wildcard) ----
$ALLOWED_ORIGINS = [
    'https://rebornian48.my.id',
    'https://www.rebornian48.my.id',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && in_array($origin, $ALLOWED_ORIGINS, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, X-Auth-Token');
    header('Access-Control-Max-Age: 600');
}

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

define('DATA_FILE', __DIR__ . '/snippets_data.json');

// ---- limits (anti-DoS / anti-disk-fill) ----
const MAX_SNIPPETS   = 1000;    // total records kept
const MAX_NAMA_LEN   = 200;
const MAX_DETAIL_LEN = 2000;
const MAX_LANG_LEN   = 40;
const MAX_TAG_LEN    = 200;
const MAX_KODE_LEN   = 100000;  // 100 KB per snippet body
const MAX_BODY_BYTES = 262144;  // 256 KB whole request cap
const RL_MAX_HITS    = 40;      // writes per window, per IP
const RL_WINDOW_SEC  = 600;     // 10 minutes

function respond($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function loadData() {
    if (!file_exists(DATA_FILE)) return [];
    $raw = file_get_contents(DATA_FILE);
    return json_decode($raw, true) ?: [];
}

function saveData($data) {
    $json = json_encode(array_values($data), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    // atomic + locked write so concurrent requests can't corrupt the file
    file_put_contents(DATA_FILE, $json, LOCK_EX);
}

/* ---- write authentication ---- */
function writeToken() {
    $env = getenv('CODEVAULT_TOKEN');
    if ($env !== false && $env !== '') return $env;
    $cfg = __DIR__ . '/config.php';
    if (is_file($cfg)) {
        $c = require $cfg;
        if (is_string($c) && $c !== '') return $c;
    }
    return null;
}

function requireWriteAuth() {
    $expected = writeToken();
    if ($expected === null) {
        respond(['error' => 'Penyimpanan dinonaktifkan: set CODEVAULT_TOKEN atau config.php di server.'], 503);
    }
    $given = $_SERVER['HTTP_X_AUTH_TOKEN'] ?? '';
    if (!is_string($given) || !hash_equals($expected, $given)) {
        respond(['error' => 'Tidak diizinkan.'], 401);
    }
}

/* ---- simple per-IP rate limit for writes ---- */
function rateLimitWrite() {
    $ip   = $_SERVER['REMOTE_ADDR'] ?? 'cli';
    $file = sys_get_temp_dir() . '/cv_rl_' . md5($ip) . '.json';
    $now  = time();
    $hits = [];
    if (is_file($file)) {
        $raw  = @file_get_contents($file);
        $hits = $raw ? (json_decode($raw, true) ?: []) : [];
    }
    $hits = array_values(array_filter($hits, fn($t) => ($now - (int)$t) < RL_WINDOW_SEC));
    if (count($hits) >= RL_MAX_HITS) {
        respond(['error' => 'Terlalu banyak permintaan. Coba lagi nanti.'], 429);
    }
    $hits[] = $now;
    @file_put_contents($file, json_encode($hits), LOCK_EX);
}

/* ---- input helpers ---- */
function clampStr($v, $max) {
    $v = trim((string)($v ?? ''));
    if (function_exists('mb_substr')) {
        if (mb_strlen($v) > $max) $v = mb_substr($v, 0, $max);
    } elseif (strlen($v) > $max) {
        $v = substr($v, 0, $max);
    }
    return $v;
}

$method = $_SERVER['REQUEST_METHOD'];
$id     = $_GET['id'] ?? null;

// read + cap body only for methods that carry one
$body = [];
if (in_array($method, ['POST', 'PUT'], true)) {
    $raw = file_get_contents('php://input');
    if (strlen($raw) > MAX_BODY_BYTES) respond(['error' => 'Payload terlalu besar.'], 413);
    $body = json_decode($raw, true) ?: [];
}

switch ($method) {
    // GET /api.php  — ambil semua snippet (publik, read-only)
    case 'GET':
        respond(loadData());

    // POST /api.php  — tambah snippet baru
    case 'POST':
        requireWriteAuth();
        rateLimitWrite();

        $nama   = clampStr($body['nama']   ?? '', MAX_NAMA_LEN);
        $detail = clampStr($body['detail'] ?? '', MAX_DETAIL_LEN);
        $kode   = clampStr($body['kode']   ?? '', MAX_KODE_LEN);
        if ($nama === '' || $detail === '' || $kode === '') {
            respond(['error' => 'nama, detail, kode wajib diisi'], 422);
        }

        $data = loadData();
        if (count($data) >= MAX_SNIPPETS) {
            respond(['error' => 'Batas jumlah snippet tercapai.'], 507);
        }

        $snippet = [
            'id'        => 'snip_' . time() . '_' . rand(1000, 9999),
            'nama'      => $nama,
            'detail'    => $detail,
            'lang'      => clampStr($body['lang'] ?? '', MAX_LANG_LEN),
            'tag'       => clampStr($body['tag']  ?? '', MAX_TAG_LEN),
            'kode'      => $kode,
            'createdAt' => date('c'),
            'updatedAt' => date('c'),
        ];
        array_unshift($data, $snippet);
        saveData($data);
        respond($snippet, 201);

    // PUT /api.php?id=xxx  — edit snippet
    case 'PUT':
        requireWriteAuth();
        rateLimitWrite();

        if (!$id) respond(['error' => 'id diperlukan'], 400);
        $data = loadData();
        $idx  = array_search($id, array_column($data, 'id'), true);
        if ($idx === false) respond(['error' => 'snippet tidak ditemukan'], 404);

        $s = $data[$idx];
        $s['nama']      = array_key_exists('nama', $body)   ? clampStr($body['nama'], MAX_NAMA_LEN)     : $s['nama'];
        $s['detail']    = array_key_exists('detail', $body) ? clampStr($body['detail'], MAX_DETAIL_LEN) : $s['detail'];
        $s['kode']      = array_key_exists('kode', $body)   ? clampStr($body['kode'], MAX_KODE_LEN)     : $s['kode'];
        $s['lang']      = array_key_exists('lang', $body)   ? clampStr($body['lang'], MAX_LANG_LEN)     : $s['lang'];
        $s['tag']       = array_key_exists('tag', $body)    ? clampStr($body['tag'], MAX_TAG_LEN)       : $s['tag'];
        $s['updatedAt'] = date('c');
        $data[$idx]     = $s;
        saveData($data);
        respond($s);

    // DELETE /api.php?id=xxx  — hapus snippet
    case 'DELETE':
        requireWriteAuth();
        rateLimitWrite();

        if (!$id) respond(['error' => 'id diperlukan'], 400);
        $data     = loadData();
        $filtered = array_filter($data, fn($s) => ($s['id'] ?? null) !== $id);
        if (count($filtered) === count($data)) respond(['error' => 'snippet tidak ditemukan'], 404);
        saveData($filtered);
        respond(['success' => true]);

    default:
        respond(['error' => 'method tidak diizinkan'], 405);
}
