# Mathe-Abitur Hamburg: Themenlandkarte

Dateien: `index.html` (Seite mit Footer), `style.css` (Aussehen), `script.js` (Funktionen) und `themen.json` (alle Inhalte). Alle vier müssen im selben Ordner liegen.

## Ein Thema in themen.json
```json
{
 "id": "kurve",              // eindeutige Kennung, nur Kleinbuchstaben
 "name": "Kurvendiskussion",
 "kurz": "Kurven",            // optional: kürzere Beschriftung im Netz
 "stufe": 7,                 // Höhe im Netz, 0 = ganz unten, beliebig hoch (z. B. bis 15)
 "jahr": 1,                  // 0 Grundlagen, 1 Studienstufe 1, 2 Studienstufe 2
 "modul": "1.1",             // optional, Modul des Bildungsplans
 "modulname": "…",           // optional
 "wahl": "6",                // optional: nur für Wahlpflichtmodul "6" oder "7"
 "bereich": "A",             // B Basis, A Analysis, S Stochastik, L Lin. Algebra/Geometrie
 "baut_auf": ["regel"],      // Querverweise: Kennungen der Voraussetzungen
 "nur_eA": false,            // true = ganzes Thema nur erhöhtes Niveau
 "kompetenzen": [
  { "text": "Extremstellen bestimmen", "beispiel": "optional, HTML erlaubt: x<sup>2</sup>" },
  { "text": "Zweiseitiger Test", "eA": true, "beispiel": "" }
 ]
}
```
- Die Kommentare (//) im Beispiel dienen nur der Erklärung, in der echten Datei sind sie nicht erlaubt.
- Neues Thema: Block kopieren, neue `id` vergeben, in anderen Themen unter `baut_auf` eintragen.
- Kennung ändern: überall ersetzen, wo sie vorkommt (auch in `baut_auf` anderer Themen).
- Haken-Speicherstand der Schüler hängt an Thema-`id` und Position der Kompetenz. Reihenfolge oder Kennungen später zu ändern setzt einzelne Haken zurück.
- Zwischen den Einträgen muss ein Komma stehen, nach dem letzten nicht. Vor dem Hochladen auf jsonlint.com prüfen.

## Lokal testen
`python3 -m http.server` im Ordner starten und http://localhost:8000 öffnen. Per Doppelklick lädt der Browser die JSON-Datei nicht.

## GitHub Pages
Alle vier Dateien ins Repository legen, unter Settings > Pages den Branch wählen. IServ o. Ä. geht genauso: alle vier Dateien in denselben Ordner hochladen.

## Lernstand
Die Selbsteinschätzung (unsicher, geht so, sicher) wird nur im Browser des Schülers gespeichert (`localStorage`). Bisherige Haken aus Version 1 werden beim ersten Start als „sicher“ übernommen.
