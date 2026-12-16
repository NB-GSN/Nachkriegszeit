<?php
/*
 * Server-Schnittstelle für das Lernspiel „Der ‚Kalte‘ Krieg?“
 *
 * VOR DEM HOCHLADEN ANPASSEN:
 *   1. LEHRER_PASSWORT unten ändern.
 *   2. Optional DATEN_ORDNER auf einen Ordner außerhalb des Web-Verzeichnisses setzen.
 *
 * Gespeichert werden nur: Kurscode, Geheimname, PIN (als Hash), Spielstand,
 * Entscheidungen, kurze Begründungen und die Position am Ende. Keine echten Namen.
 */

const LEHRER_PASSWORT = 'bitte-aendern';
const DATEN_ORDNER    = __DIR__ . '/daten';

// Erlaubt den Aufruf auch von GitHub Pages aus (keine Cookies, daher unkritisch).
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }

function antwort($daten, int $status = 200): void {
    http_response_code($status);
    echo json_encode($daten, JSON_UNESCAPED_UNICODE);
    exit;
}
function fehler(string $text, int $status = 400): void { antwort(['ok' => false, 'fehler' => $text], $status); }

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    if (!is_dir(DATEN_ORDNER)) mkdir(DATEN_ORDNER, 0770, true);
    $ht = DATEN_ORDNER . '/.htaccess';
    if (!file_exists($ht)) file_put_contents($ht, "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n");
    $pdo = new PDO('sqlite:' . DATEN_ORDNER . '/spiel.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->exec('PRAGMA foreign_keys = ON');
    $pdo->exec('PRAGMA busy_timeout = 4000');
    $pdo->exec('CREATE TABLE IF NOT EXISTS kurs (
        code TEXT PRIMARY KEY, name TEXT NOT NULL, angelegt INTEGER NOT NULL)');
    $pdo->exec('CREATE TABLE IF NOT EXISTS spieler (
        id INTEGER PRIMARY KEY AUTOINCREMENT, kurs TEXT NOT NULL REFERENCES kurs(code) ON DELETE CASCADE,
        name TEXT NOT NULL, pin TEXT NOT NULL, token TEXT NOT NULL UNIQUE, stand TEXT,
        angelegt INTEGER NOT NULL, UNIQUE(kurs, name))');
    $pdo->exec('CREATE TABLE IF NOT EXISTS entscheidung (
        spieler INTEGER NOT NULL REFERENCES spieler(id) ON DELETE CASCADE, runde TEXT NOT NULL,
        us INTEGER NOT NULL, su INTEGER NOT NULL, fieber INTEGER NOT NULL, begruendung TEXT NOT NULL DEFAULT \'\',
        versteckt INTEGER NOT NULL DEFAULT 0, markiert INTEGER NOT NULL DEFAULT 0, zeit INTEGER NOT NULL,
        PRIMARY KEY(spieler, runde))');
    $pdo->exec('CREATE TABLE IF NOT EXISTS position (
        spieler INTEGER PRIMARY KEY REFERENCES spieler(id) ON DELETE CASCADE, wert INTEGER NOT NULL,
        argument TEXT NOT NULL, versteckt INTEGER NOT NULL DEFAULT 0, markiert INTEGER NOT NULL DEFAULT 0,
        zeit INTEGER NOT NULL)');
    $pdo->exec('CREATE TABLE IF NOT EXISTS versuch (ip TEXT NOT NULL, zeit INTEGER NOT NULL)');
    return $pdo;
}

function eingabe(): array {
    $roh = file_get_contents('php://input');
    $j = json_decode($roh ?: '[]', true);
    return is_array($j) ? $j : [];
}
function text($v, int $max): string {
    $s = trim((string)($v ?? ''));
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    return mb_substr($s, 0, $max);
}
function runde_id($v): string {
    $s = (string)$v;
    if (!preg_match('/^[a-z0-9-]{1,20}$/', $s)) fehler('Ungültige Runde.');
    return $s;
}
/* Schutz gegen Durchprobieren: gezählt werden nur Fehlversuche, weil ein ganzer Kurs
   hinter derselben Schul-IP sitzt. */
function gesperrt(int $max, int $sekunden): void {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '?';
    $db = db();
    $db->prepare('DELETE FROM versuch WHERE zeit < ?')->execute([time() - 3600]);
    $q = $db->prepare('SELECT COUNT(*) FROM versuch WHERE ip = ? AND zeit > ?');
    $q->execute([$ip, time() - $sekunden]);
    if ((int)$q->fetchColumn() >= $max) fehler('Zu viele Fehlversuche. Bitte einige Minuten warten.', 429);
}
function fehlversuch(): void {
    db()->prepare('INSERT INTO versuch (ip, zeit) VALUES (?, ?)')->execute([$_SERVER['REMOTE_ADDR'] ?? '?', time()]);
}
function spieler_aus_token(array $e): array {
    $t = (string)($e['token'] ?? '');
    if (!preg_match('/^[a-f0-9]{48}$/', $t)) fehler('Bitte neu anmelden.', 401);
    $q = db()->prepare('SELECT * FROM spieler WHERE token = ?');
    $q->execute([$t]);
    $s = $q->fetch();
    if (!$s) fehler('Bitte neu anmelden.', 401);
    return $s;
}
function lehrer(array $e): void {
    if (LEHRER_PASSWORT === 'bitte-aendern') fehler('In api.php muss zuerst LEHRER_PASSWORT geändert werden.', 403);
    gesperrt(40, 600);
    if (!hash_equals(LEHRER_PASSWORT, (string)($e['passwort'] ?? ''))) { fehlversuch(); fehler('Passwort falsch.', 403); }
}
function kurs_code(string $v): string {
    $c = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $v));
    if ($c === '' || strlen($c) > 8) fehler('Kurscode ungültig.');
    return $c;
}

/* Statistik eines Kurses. $alles = true liefert alle Texte (Lehreransicht). */
function statistik(string $kurs, bool $alles, ?int $eigene = null): array {
    $db = db();
    $q = $db->prepare('SELECT e.runde, e.us, e.su, e.fieber, e.begruendung, e.versteckt, e.markiert, e.spieler, s.name
        FROM entscheidung e JOIN spieler s ON s.id = e.spieler WHERE s.kurs = ? ORDER BY e.zeit');
    $q->execute([$kurs]);
    $runden = [];
    foreach ($q as $r) {
        $id = $r['runde'];
        if (!isset($runden[$id])) $runden[$id] = ['n' => 0, 'us' => [], 'su' => [], 'fieber' => 0, 'stimmen' => []];
        $R = &$runden[$id];
        $R['n']++;
        $R['us'][$r['us']] = ($R['us'][$r['us']] ?? 0) + 1;
        $R['su'][$r['su']] = ($R['su'][$r['su']] ?? 0) + 1;
        $R['fieber'] += (int)$r['fieber'];
        if ($r['begruendung'] !== '' && ($alles || !$r['versteckt'])) {
            $st = ['us' => (int)$r['us'], 'su' => (int)$r['su'], 'text' => $r['begruendung'],
                   'markiert' => (int)$r['markiert'], 'eigen' => $eigene !== null && (int)$r['spieler'] === $eigene];
            if ($alles) { $st['name'] = $r['name']; $st['spieler'] = (int)$r['spieler']; $st['versteckt'] = (int)$r['versteckt']; }
            $R['stimmen'][] = $st;
        }
        unset($R);
    }
    foreach ($runden as &$R) {
        $R['fieber'] = $R['n'] ? round($R['fieber'] / $R['n']) : null;
        if (!$alles) {
            // Für Lernende: höchstens zwei Begründungen pro Option und Seite, zufällig, ohne die eigene.
            $fremd = array_values(array_filter($R['stimmen'], fn($s) => !$s['eigen']));
            shuffle($fremd);
            $zahl = [];
            $R['stimmen'] = [];
            foreach ($fremd as $s) {
                $k = $s['us'] . '-' . $s['su'];
                if (($zahl[$k] ?? 0) >= 2 || count($R['stimmen']) >= 6) continue;
                $zahl[$k] = ($zahl[$k] ?? 0) + 1;
                unset($s['eigen']);
                $R['stimmen'][] = $s;
            }
        }
    }
    unset($R);
    $q = $db->prepare('SELECT p.wert, p.argument, p.versteckt, p.markiert, p.spieler, s.name FROM position p
        JOIN spieler s ON s.id = p.spieler WHERE s.kurs = ? ORDER BY p.zeit');
    $q->execute([$kurs]);
    $pos = [];
    foreach ($q as $p) {
        if (!$alles && $p['versteckt']) { $pos[] = ['wert' => (int)$p['wert'], 'argument' => '']; continue; }
        $e = ['wert' => (int)$p['wert'], 'argument' => $p['argument'], 'markiert' => (int)$p['markiert']];
        if ($alles) { $e['name'] = $p['name']; $e['spieler'] = (int)$p['spieler']; $e['versteckt'] = (int)$p['versteckt']; }
        $pos[] = $e;
    }
    $q = $db->prepare('SELECT COUNT(*) FROM spieler WHERE kurs = ?');
    $q->execute([$kurs]);
    return ['spielende' => (int)$q->fetchColumn(), 'runden' => (object)$runden, 'positionen' => $pos];
}

try {
    $a = $_GET['a'] ?? '';
    $e = eingabe();
    $db = db();

    switch ($a) {
    case 'ping':
        antwort(['ok' => true]);

    case 'anmelden': {
        gesperrt(40, 600);
        $kurs = kurs_code((string)($e['kurs'] ?? ''));
        $name = text($e['name'] ?? '', 24);
        $pin  = (string)($e['pin'] ?? '');
        if (mb_strlen($name) < 3) fehler('Der Geheimname braucht mindestens 3 Zeichen.');
        if (!preg_match('/^\d{4}$/', $pin)) fehler('Die PIN besteht aus genau 4 Ziffern.');
        $q = $db->prepare('SELECT name FROM kurs WHERE code = ?');
        $q->execute([$kurs]);
        $kursname = $q->fetchColumn();
        if ($kursname === false) { fehlversuch(); fehler('Diesen Kurscode gibt es nicht.'); }
        $q = $db->prepare('SELECT * FROM spieler WHERE kurs = ? AND name = ? COLLATE NOCASE');
        $q->execute([$kurs, $name]);
        $s = $q->fetch();
        if ($s) {
            if (!password_verify($pin, $s['pin'])) { fehlversuch(); fehler('Diesen Geheimnamen gibt es schon, und die PIN passt nicht. Wählen Sie einen anderen Namen oder prüfen Sie die PIN.'); }
            antwort(['ok' => true, 'token' => $s['token'], 'name' => $s['name'], 'kurs' => $kurs, 'kursname' => $kursname,
                     'stand' => $s['stand'] ? json_decode($s['stand'], true) : null, 'neu' => false]);
        }
        $token = bin2hex(random_bytes(24));
        $db->prepare('INSERT INTO spieler (kurs, name, pin, token, angelegt) VALUES (?, ?, ?, ?, ?)')
           ->execute([$kurs, $name, password_hash($pin, PASSWORD_DEFAULT), $token, time()]);
        antwort(['ok' => true, 'token' => $token, 'name' => $name, 'kurs' => $kurs, 'kursname' => $kursname, 'stand' => null, 'neu' => true]);
    }

    case 'stand': {
        $s = spieler_aus_token($e);
        $stand = json_encode($e['stand'] ?? null, JSON_UNESCAPED_UNICODE);
        if (strlen($stand) > 60000) fehler('Spielstand zu groß.');
        $db->prepare('UPDATE spieler SET stand = ? WHERE id = ?')->execute([$stand, $s['id']]);
        antwort(['ok' => true]);
    }

    case 'entscheidung': {
        $s = spieler_aus_token($e);
        $runde = runde_id($e['runde'] ?? '');
        $us = (int)($e['us'] ?? -1); $su = (int)($e['su'] ?? -1);
        if ($us < 0 || $us > 9 || $su < 0 || $su > 9) fehler('Ungültige Entscheidung.');
        $fieber = max(0, min(100, (int)($e['fieber'] ?? 0)));
        $db->prepare('INSERT INTO entscheidung (spieler, runde, us, su, fieber, begruendung, zeit) VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(spieler, runde) DO UPDATE SET us = excluded.us, su = excluded.su, fieber = excluded.fieber,
            begruendung = excluded.begruendung, zeit = excluded.zeit')
           ->execute([$s['id'], $runde, $us, $su, $fieber, text($e['begruendung'] ?? '', 400), time()]);
        antwort(['ok' => true, 'kurs' => statistik($s['kurs'], false, (int)$s['id'])]);
    }

    case 'position': {
        $s = spieler_aus_token($e);
        $wert = max(0, min(100, (int)($e['wert'] ?? 50)));
        $db->prepare('INSERT INTO position (spieler, wert, argument, zeit) VALUES (?, ?, ?, ?)
            ON CONFLICT(spieler) DO UPDATE SET wert = excluded.wert, argument = excluded.argument, zeit = excluded.zeit')
           ->execute([$s['id'], $wert, text($e['argument'] ?? '', 600), time()]);
        antwort(['ok' => true, 'kurs' => statistik($s['kurs'], false, (int)$s['id'])]);
    }

    case 'kurs': {
        $s = spieler_aus_token($e);
        antwort(['ok' => true, 'kurs' => statistik($s['kurs'], false, (int)$s['id'])]);
    }

    /* ---------- Lehrerfunktionen ---------- */
    case 'lehrer_kurse': {
        lehrer($e);
        $r = $db->query('SELECT k.code, k.name, k.angelegt, (SELECT COUNT(*) FROM spieler s WHERE s.kurs = k.code) AS spielende
            FROM kurs k ORDER BY k.angelegt DESC')->fetchAll();
        antwort(['ok' => true, 'kurse' => $r]);
    }
    case 'lehrer_kurs_anlegen': {
        lehrer($e);
        $name = text($e['name'] ?? '', 60);
        if ($name === '') fehler('Bitte einen Namen für den Kurs angeben.');
        $zeichen = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        do {
            $code = '';
            for ($i = 0; $i < 5; $i++) $code .= $zeichen[random_int(0, strlen($zeichen) - 1)];
            $q = $db->prepare('SELECT 1 FROM kurs WHERE code = ?'); $q->execute([$code]);
        } while ($q->fetchColumn());
        $db->prepare('INSERT INTO kurs (code, name, angelegt) VALUES (?, ?, ?)')->execute([$code, $name, time()]);
        antwort(['ok' => true, 'code' => $code]);
    }
    case 'lehrer_daten': {
        lehrer($e);
        $kurs = kurs_code((string)($e['kurs'] ?? ''));
        antwort(['ok' => true, 'kurs' => statistik($kurs, true)]);
    }
    case 'lehrer_beitrag': {
        lehrer($e);
        $feld = ($e['feld'] ?? '') === 'markiert' ? 'markiert' : 'versteckt';
        $wert = !empty($e['wert']) ? 1 : 0;
        $sp = (int)($e['spieler'] ?? 0);
        if (($e['typ'] ?? '') === 'position') {
            $db->prepare("UPDATE position SET $feld = ? WHERE spieler = ?")->execute([$wert, $sp]);
        } else {
            $db->prepare("UPDATE entscheidung SET $feld = ? WHERE spieler = ? AND runde = ?")
               ->execute([$wert, $sp, runde_id($e['runde'] ?? '')]);
        }
        antwort(['ok' => true]);
    }
    case 'lehrer_spieler_loeschen': {
        lehrer($e);
        $db->prepare('DELETE FROM spieler WHERE id = ?')->execute([(int)($e['spieler'] ?? 0)]);
        antwort(['ok' => true]);
    }
    case 'lehrer_kurs_loeschen': {
        lehrer($e);
        $kurs = kurs_code((string)($e['kurs'] ?? ''));
        $db->prepare('DELETE FROM kurs WHERE code = ?')->execute([$kurs]);
        antwort(['ok' => true]);
    }
    default:
        fehler('Unbekannte Aktion.', 404);
    }
} catch (Throwable $t) {
    error_log('kalter-krieg api: ' . $t->getMessage());
    fehler('Serverfehler. Bitte später erneut versuchen.', 500);
}
