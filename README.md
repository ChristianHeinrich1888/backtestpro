# BackTestPro

Portfolio-Backtesting-Tool · live unter https://invest.christian-heinrich.me

Jeder Upload auf den Branch `main` baut die Seite automatisch neu und veröffentlicht sie
(GitHub Actions → GitHub Pages). Alle Versionen bleiben im Commit-Verlauf erhalten.
Die aktuelle Version steht unten im Footer der Website (Datum · Commit).

## Neue Version hochladen
- Im Browser: auf GitHub `src/App.jsx` öffnen → Stift-Symbol → neuen Code einfügen → "Commit changes"
- Oder: "Add file" → "Upload files" → neue `App.jsx` in den Ordner `src` ziehen
Nach ca. 1–2 Minuten ist die neue Version online (Fortschritt im Tab "Actions").

## Alte Version zurückholen
Tab "Code" → "History" (Uhr-Symbol) → gewünschten Stand öffnen → Datei kopieren und erneut committen.

## Einmalige Einrichtung
Siehe EINRICHTUNG.md

## Lokal starten (optional)
npm install && npm run dev
