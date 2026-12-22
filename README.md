# Bite Left – Homepage

Die Homepage von Bite Left (Startseite, Warteliste, Impressum, Datenschutz, Konto löschen). Die App selbst liegt getrennt in
[bite-left/webapp](https://github.com/bite-left/webapp).

## Aufbau

- `src/template.html`: hier wird die Seite bearbeitet (Texte, Aussehen, alles in einer Datei)
- `src/logo/`, `src/icons/`: Logo und Produktbilder, Kopien aus Marketing und App. Ändert sich dort das Logo, hier die Datei ersetzen
- `src/build.js`: baut daraus `index.html`
- `index.html`: die fertige Seite, nicht von Hand ändern

## Bauen

```
node src/build.js
```

Danach `index.html` im Browser öffnen. Es sind keine Pakete nötig.

## Stand

Die Seite ist noch nicht online, nur eine Vorschau. Vorher zu klären: die gelb markierten Stellen („offen“) in Impressum und
Datenschutz, der Anbieter für die Warteliste (das Formular verschickt noch nichts) und das Hosting. Die Schriften kommen noch von
Google und sollten vor dem Start selbst ausgeliefert werden.
