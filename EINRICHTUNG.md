# Einmalige Einrichtung (ca. 15 Minuten)

## 1. GitHub-Repository anlegen
1. github.com → oben rechts "+" → "New repository"
2. Name: `backtestpro` · Sichtbarkeit: **Public** (GitHub Pages ist bei Private nur mit bezahltem Plan möglich)
3. "Create repository" – NICHT mit README initialisieren
4. Auf der leeren Repo-Seite: "uploading an existing file" anklicken und den **Inhalt** des
   entpackten Ordners `backtestpro-site` hineinziehen (inkl. Ordner `.github`, `src`, `public`)
   → "Commit changes"
   Tipp: Der Ordner `.github` ist auf Mac/Windows oft versteckt.
   Mac: im Finder Cmd+Shift+. drücken · Windows: Ansicht → "Ausgeblendete Elemente".
   Falls er trotzdem fehlt: auf GitHub "Add file" → "Create new file" →
   Name `.github/workflows/deploy.yml` → Inhalt der Datei hineinkopieren.

## 2. GitHub Pages einschalten
1. Im Repo: Settings → Pages
2. Bei "Build and deployment" → Source: **GitHub Actions**
3. Tab "Actions" öffnen → Workflow "Website veröffentlichen" sollte laufen (grüner Haken = fertig)
   Läuft keiner: Workflow anklicken → "Run workflow"

## 3. Subdomain bei Strato auf GitHub zeigen lassen
1. Strato Kundenlogin → "Domains" → "Domainverwaltung"
2. Bei christian-heinrich.me → "Subdomain anlegen" → `invest`
3. Bei der Subdomain `invest` → Zahnrad/"Verwalten" → "DNS" → **CNAME-Record**
4. Ziel eintragen: `<dein-github-name>.github.io`  (ohne https, ohne Repo-Namen)
5. Speichern. Falls Strato meldet, dass ein A-Record/Weiterleitung existiert: diese zuerst entfernen.

## 4. Domain in GitHub bestätigen
1. Repo → Settings → Pages → "Custom domain": `invest.christian-heinrich.me` → Save
2. Warten bis "DNS check successful" erscheint (wenige Minuten bis einige Stunden)
3. Haken bei **"Enforce HTTPS"** setzen (wird verfügbar, sobald das Zertifikat erstellt ist)

Fertig – https://invest.christian-heinrich.me

## Hinweis Datenschutz / Zugriff
Die Seite ist öffentlich erreichbar (Suchmaschinen per noindex ausgeschlossen), und der Code ist bei
einem Public-Repo einsehbar. Gespeicherte Portfolios liegen nur im eigenen Browser (localStorage).
