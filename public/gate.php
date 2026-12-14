<?php
// BackTestPro-Zugang: gleicher Login wie das Tradejournal (gleiche Benutzer, gleiche Sitzung).
// Wer im Tradejournal angemeldet ist, kommt direkt hinein, sonst erscheint hier das Login.
declare(strict_types=1);

// Ordner des Tradejournals relativ zu diesem Ordner (beide liegen nebeneinander)
const TJ_API = __DIR__ . '/../tradejournal/api/lib.php';

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('X-Frame-Options: DENY');

if (!is_file(TJ_API)) {
    http_response_code(503);
    exit('Tradejournal nicht gefunden (erwartet neben diesem Ordner unter ../tradejournal).');
}
require TJ_API;   // start_session(), db()

start_session();
$error = '';

if (isset($_GET['logout'])) {
    $_SESSION = [];
    session_destroy();
    header('Location: ./');
    exit;
}

if (empty($_SESSION['uid']) && ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    if (!hash_equals($_SESSION['csrf'] ?? '', (string)($_POST['csrf'] ?? ''))) {
        $error = 'Sitzung abgelaufen, bitte erneut versuchen.';
    } else {
        $_SESSION['fails'] = $_SESSION['fails'] ?? 0;
        if ($_SESSION['fails'] >= 5 && time() - ($_SESSION['last_fail'] ?? 0) < 300) {
            $error = 'Zu viele Versuche. Bitte 5 Minuten warten.';
        } else {
            $st = db()->prepare('SELECT id, password_hash FROM app_user WHERE username = ?');
            $st->execute([trim((string)($_POST['username'] ?? ''))]);
            $u = $st->fetch();
            if ($u && password_verify((string)($_POST['password'] ?? ''), $u['password_hash'])) {
                session_regenerate_id(true);
                $_SESSION = ['uid' => (int)$u['id']];
                header('Location: ./');
                exit;
            }
            $_SESSION['fails']++;
            $_SESSION['last_fail'] = time();
            sleep(1);
            $error = 'Benutzername oder Passwort falsch.';
        }
    }
}

if (empty($_SESSION['uid'])) {
    $_SESSION['csrf'] = $_SESSION['csrf'] ?? bin2hex(random_bytes(16));
    http_response_code(401);
    header('Cache-Control: no-store');
    header('Content-Type: text/html; charset=utf-8');
    $h = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES);
    ?><!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>BackTestPro – Anmelden</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* gleiches Aussehen wie die Anmeldung im Tradejournal */
:root{--paper:#eef1f4;--surface:#fff;--ink:#1b2632;--muted:#5d6a77;--line:#d6dde4;--indigo:#3346a8;--loss:#b3363b;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--paper:#141a21;--surface:#1b232c;--ink:#e5eaef;--muted:#9aa7b4;--line:#2c3742;--indigo:#93a0f2;--loss:#f07478;color-scheme:dark}}
*{box-sizing:border-box}
html,body{margin:0;background:var(--paper);color:var(--ink);font-family:'Barlow',system-ui,sans-serif;font-size:15px;line-height:1.45}
.login{min-height:100vh;display:grid;place-items:center;padding:16px}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:8px}
.login form{width:min(360px,100%);padding:24px;display:grid;gap:14px}
.login h1{margin:0;font-size:1.4rem}
.field{display:grid;gap:4px;font-size:.85rem;color:var(--muted)}
.input{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:4px;padding:6px 8px;font:inherit;width:100%}
.btn{border:1px solid var(--indigo);background:var(--indigo);color:#fff;border-radius:4px;padding:7px 14px;cursor:pointer;font:inherit;font-weight:500}
.loss{color:var(--loss);margin:0}
</style></head><body>
<div class="login">
<form class="panel" method="post" action="./">
  <h1>BackTestPro</h1>
  <label class="field">Benutzername<input class="input" name="username" autocomplete="username" required autofocus></label>
  <label class="field">Passwort<input class="input" name="password" type="password" autocomplete="current-password" required></label>
  <?php if ($error): ?><p class="loss" role="alert"><?= $h($error) ?></p><?php endif; ?>
  <input type="hidden" name="csrf" value="<?= $h($_SESSION['csrf']) ?>">
  <button class="btn">Anmelden</button>
</form>
</div></body></html><?php
    exit;
}
session_write_close();

// Eigene Assets: als JSON-Datei in diesem Ordner (Punkt-Datei, wird nie direkt ausgeliefert)
if (($_GET['api'] ?? '') === 'assets') {
    $file = __DIR__ . '/.custom-assets.json';
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
        if (($_SERVER['HTTP_X_BACKTEST'] ?? '') !== '1') fail(403, 'Anfrage nicht von der App.');
        $raw = file_get_contents('php://input') ?: '';
        if (strlen($raw) > 3000000) fail(413, 'Zu groß.');
        $in = json_decode($raw, true);
        if (!is_array($in) || !array_is_list($in) || count($in) > 300) fail(400, 'Ungültige Daten.');
        $clean = [];
        foreach ($in as $a) {
            if (!is_array($a)) fail(400, 'Ungültige Daten.');
            $t = (string)($a['t'] ?? '');
            $cl = (string)($a['cl'] ?? '');
            if (!preg_match('/^[A-Z0-9.\-_^:]{1,20}$/', $t) || !preg_match('/^#[0-9a-fA-F]{6}$/', $cl)) fail(400, 'Ungültiger Ticker oder Farbe.');
            $r = $a['r'] ?? null; $v = $a['v'] ?? null;
            if (!is_numeric($r) || !is_numeric($v) || $r < -0.5 || $r > 2 || $v < 0 || $v > 3) fail(400, 'Ungültige Rendite oder Volatilität.');
            $x = ['t' => $t, 'n' => mb_substr(trim((string)($a['n'] ?? $t)), 0, 80), 'c' => mb_substr(trim((string)($a['c'] ?? 'Eigene')), 0, 30),
                  'r' => (float)$r, 'v' => (float)$v, 'cl' => $cl, 'custom' => true];
            if (isset($a['g']) && is_string($a['g']) && trim($a['g']) !== '') $x['g'] = mb_substr(trim($a['g']), 0, 30);
            if (isset($a['tax']) && is_numeric($a['tax']) && $a['tax'] >= 0 && $a['tax'] <= 60) $x['tax'] = (float)$a['tax'];
            if (isset($a['since']) && is_numeric($a['since']) && $a['since'] >= 1900 && $a['since'] <= 2100) $x['since'] = (int)$a['since'];
            if (isset($a['h'])) {
                if (!is_array($a['h']) || count($a['h']) > 1500) fail(400, 'Ungültige Kursdaten.');
                $h = [];
                foreach ($a['h'] as $k => $r2) {
                    if (!preg_match('/^\d{4}-(0[1-9]|1[0-2])$/', (string)$k) || !is_numeric($r2) || $r2 < -0.99 || $r2 > 20) fail(400, 'Ungültige Kursdaten.');
                    $h[(string)$k] = (float)$r2;
                }
                if ($h) $x['h'] = $h;
            }
            $clean[] = $x;
        }
        if (file_put_contents($file, json_encode($clean, JSON_UNESCAPED_UNICODE | JSON_PRESERVE_ZERO_FRACTION), LOCK_EX) === false) fail(500, 'Konnte nicht speichern.');
        out(['ok' => true, 'count' => count($clean)]);
    }
    $d = is_file($file) ? json_decode((string)file_get_contents($file), true) : [];
    out(is_array($d) ? $d : []);
}

// Gespeicherte Zusammensetzungen (Speichern/Laden): {name: JSON-Text}, als Punkt-Datei in diesem Ordner
if (($_GET['api'] ?? '') === 'saved') {
    $file = __DIR__ . '/.saved-portfolios.json';
    $d = is_file($file) ? json_decode((string)file_get_contents($file), true) : [];
    if (!is_array($d)) $d = [];
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
        if (($_SERVER['HTTP_X_BACKTEST'] ?? '') !== '1') fail(403, 'Anfrage nicht von der App.');
        $raw = file_get_contents('php://input') ?: '';
        if (strlen($raw) > 1000000) fail(413, 'Zu groß.');
        $in = json_decode($raw, true);
        $k = is_array($in) ? (string)($in['key'] ?? '') : '';
        if (!preg_match('/^bt:.{1,120}$/su', $k)) fail(400, 'Ungültiger Name.');
        if (!empty($in['delete'])) { unset($d[$k]); }
        else {
            $v = $in['value'] ?? null;
            if (!is_string($v) || !is_array(json_decode($v, true))) fail(400, 'Ungültige Daten.');
            if (!isset($d[$k]) && count($d) >= 300) fail(400, 'Zu viele gespeicherte Einträge.');
            $d[$k] = $v;
        }
        if (file_put_contents($file, json_encode($d, JSON_UNESCAPED_UNICODE), LOCK_EX) === false) fail(500, 'Konnte nicht speichern.');
        out(['ok' => true]);
    }
    out((object)$d);
}

// Angemeldet: angefragte Datei aus diesem Ordner ausliefern
$f = (string)($_GET['f'] ?? '');
if ($f === '' || str_ends_with($f, '/')) $f .= 'index.html';
$base = realpath(__DIR__);
$path = realpath(__DIR__ . '/' . $f);
$name = basename((string)$path);
if ($path === false || !str_starts_with($path, $base . DIRECTORY_SEPARATOR) || !is_file($path)
    || $name[0] === '.' || str_ends_with($name, '.php')) {
    http_response_code(404);
    exit('Nicht gefunden.');
}
$types = ['html' => 'text/html; charset=utf-8', 'js' => 'text/javascript; charset=utf-8', 'css' => 'text/css; charset=utf-8',
    'json' => 'application/json', 'svg' => 'image/svg+xml', 'png' => 'image/png', 'jpg' => 'image/jpeg', 'ico' => 'image/x-icon',
    'woff2' => 'font/woff2', 'woff' => 'font/woff', 'map' => 'application/json', 'txt' => 'text/plain; charset=utf-8'];
$ext = strtolower(pathinfo($path, PATHINFO_EXTENSION));
header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
// Dateien in assets/ haben Prüfsummen im Namen und dürfen lange im (privaten) Browser-Cache bleiben
header('Cache-Control: ' . (str_starts_with($f, 'assets/') ? 'private, max-age=31536000, immutable' : 'private, no-cache'));
header('Content-Length: ' . filesize($path));
readfile($path);
