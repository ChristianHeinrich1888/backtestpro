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
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#080c1a;color:#e5e9f5;font:15px/1.4 system-ui,sans-serif}
form{width:min(320px,90vw);display:grid;gap:12px;padding:28px;border-radius:12px;background:#111733;box-shadow:0 8px 30px #0006}
h1{margin:0 0 4px;font-size:20px}p{margin:0;color:#9aa3c0;font-size:13px}
input{padding:10px;border-radius:8px;border:1px solid #2a335c;background:#0b1026;color:inherit;font:inherit}
button{padding:10px;border:0;border-radius:8px;background:#4f7cff;color:#fff;font:inherit;font-weight:600;cursor:pointer}
.err{color:#ff7b7b}
</style></head><body>
<form method="post" action="./">
  <h1>BackTestPro</h1><p>Anmeldung mit deinem Tradejournal-Zugang</p>
  <?php if ($error): ?><div class="err"><?= $h($error) ?></div><?php endif; ?>
  <input name="username" placeholder="Benutzername" autocomplete="username" required autofocus>
  <input name="password" type="password" placeholder="Passwort" autocomplete="current-password" required>
  <input type="hidden" name="csrf" value="<?= $h($_SESSION['csrf']) ?>">
  <button>Anmelden</button>
</form></body></html><?php
    exit;
}
session_write_close();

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
