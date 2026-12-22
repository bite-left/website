# Bite Left – Homepage

Die Homepage von Bite Left (Startseite, Warteliste, Impressum, Datenschutz, Konto löschen). Die App selbst liegt getrennt in
[bite-left/webapp](https://github.com/bite-left/webapp).

## Aufbau

- `src/template.html`: hier wird die Seite bearbeitet (Texte, Aussehen, alles in einer Datei)
- `src/logo/`, `src/icons/`: Logo und Produktbilder, Kopien aus Marketing und App. Ändert sich dort das Logo, hier die Datei ersetzen
- `src/fonts/`: Schriften samt Lizenz
- `src/build.js`: baut daraus `index.html`
- `index.html`: die fertige Seite, nicht von Hand ändern

## Bauen

```
node src/build.js
```

Danach `index.html` im Browser öffnen. Es sind keine Pakete nötig.

## Stand

Die Seite ist noch nicht online, nur eine Vorschau. Vorher zu klären: die gelb markierten Stellen („offen“) in Impressum und
Datenschutz, der Anbieter für die Warteliste (das Formular verschickt noch nichts) und das Hosting.

## Sicherheit

- Die Schriften liegen in `src/fonts/` (Lizenz: SIL OFL) und stecken in der fertigen Seite. Es wird nichts von Dritten geladen.
- `src/build.js` setzt eine Content Security Policy: Nur Skript und CSS aus der Vorlage laufen. `style="…"` und `onclick="…"` direkt
  am Element funktionieren deshalb nicht. Sobald die Warteliste angeschlossen wird, muss ihr Anbieter dort erlaubt werden.
- Diese Header kann nur das Hosting setzen, vor dem Livegang dort eintragen:

```
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: frame-ancestors 'none'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```
