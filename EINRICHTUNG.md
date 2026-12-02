# Einrichtung auf Strato: Hauptseite leer, Tradejournal und BackTestPro als Unterordner

Ziel:
- https://christian-heinrich.me            → leere Seite
- https://christian-heinrich.me/tradejournal → Tradejournal (eigener Login)
- https://christian-heinrich.me/invest       → BackTestPro (Strato-Verzeichnisschutz)

Aufbau auf dem Strato-Webspace:

    /christian-heinrich.me/          ← Ziel der Domain
        index.html, .htaccess, robots.txt   (aus hauptseite.zip)
        tradejournal/                ← bisheriger Ordner /tradejournal, verschoben
        invest/                      ← BackTestPro

## 1. Ordner umbauen (FileZilla, ca. 5 Minuten)
1. Mit SFTP verbinden (wie beim Tradejournal). Versteckte Dateien einblenden: Server → "Anzeigen versteckter Dateien erzwingen".
2. Im Hauptverzeichnis neuen Ordner `christian-heinrich.me` anlegen.
3. Inhalt von `hauptseite.zip` (index.html, .htaccess, robots.txt) dort hineinladen.
4. Den Ordner `/tradejournal` per Drag & Drop in `christian-heinrich.me` ziehen.
   Das ist ein Verschieben, keine Kopie: config.local.php und alle Einstellungen gehen mit.
5. In `christian-heinrich.me` einen leeren Ordner `invest` anlegen.

## 2. Domain umstellen (direkt danach)
Strato → Domains → Domainverwaltung → christian-heinrich.me → Ziel/Umleitung → Verzeichnis
`/christian-heinrich.me` wählen → speichern. Zwischen Schritt 1.4 und hier ist das Tradejournal kurz nicht erreichbar.

## 3. Tradejournal-Repo anpassen
Repo `Tradejournal` → Settings → Secrets and variables → Actions → `STRATO_SFTP_PATH` bearbeiten:
`/christian-heinrich.me/tradejournal`

## 4. BackTestPro-Repo einrichten
1. Inhalt dieses Ordners ins Repo `backtestpro` laden (inkl. `.github`; notfalls
   `.github/workflows/deploy.yml` über "Add file" → "Create new file" anlegen).
2. Secrets anlegen (Settings → Secrets and variables → Actions). Die ersten drei wie im Tradejournal-Repo:

| Name | Wert |
|---|---|
| `STRATO_SFTP_HOST` | z. B. `50xxxxxx03.ssh.w2.strato.hosting` |
| `STRATO_SFTP_USER` | SFTP-Benutzername |
| `STRATO_SFTP_PASSWORD` | SFTP-Passwort |
| `STRATO_SFTP_PATH` | `/christian-heinrich.me/invest` |

3. Actions → "Website veröffentlichen (Strato)" → "Run workflow". Grüner Haken = fertig.

## 5. Login
Nichts einzurichten. BackTestPro nutzt den Login des Tradejournals (`gate.php` + `.htaccess` im Ordner `invest`):
gleiche Benutzer, gleiches Passwort, gleiche Sitzung. Wer im Tradejournal angemeldet ist, kommt direkt hinein.
Abmelden: https://christian-heinrich.me/invest/?logout
Voraussetzung: `invest` und `tradejournal` liegen nebeneinander im selben Ordner.

## 6. Nach dem Umzug prüfen
- https://christian-heinrich.me/tradejournal öffnen und einmal neu anmelden.
- Kalender-Abo (ICS) aus dem Tradejournal: Die Adresse enthält jetzt `/tradejournal/`.
  Im Tradejournal den Kalender-Link neu erzeugen und im Kalenderprogramm ersetzen.
- Brücke: Keine Änderung nötig, die Herkunft bleibt https://christian-heinrich.me.

## Neue Version von BackTestPro
`src/App.jsx` auf GitHub ändern → "Commit changes". Nach 1–2 Minuten online.

## Aufräumen (optional)
- GitHub `backtestpro`: Settings → Pages → Source auf "None"
- Strato: Subdomain `invest` samt CNAME-Eintrag löschen
