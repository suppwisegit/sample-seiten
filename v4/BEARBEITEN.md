# Seite selbst bearbeiten (v4)

Diese Anleitung ist für eine Person ohne HTML-Kenntnisse. Sie brauchen nur einen
Texteditor und die Dateien in diesem Ordner. Die Seite ist die kurze Fassung vom
20.12.2026: ein Gedanke je Abschnitt, wenig Text, zwei Bilder.

## Text ändern

1. Öffnen Sie `index.html` in einem Texteditor.
2. Suchen Sie den Abschnitt, den Sie ändern möchten. Die Inhaltsblöcke sind mit
   Markierungen versehen, zum Beispiel:

   - `<!-- INHALT:leistungen -->` bis `<!-- /INHALT -->` (Überschrift, fünf
     Zeilen, Preiszeile und „Für wen")
   - `<!-- INHALT:leistung-1 -->` bis `<!-- /INHALT -->` (Leistung 1 bis 5,
     je eine Zeile mit Titel und einem Satz)
   - `<!-- INHALT:preise -->` bis `<!-- /INHALT -->` (Preiszeile und der kleine
     Satz „Beratung ersetzt keine Psychotherapie.")
   - `<!-- INHALT:fuer-wen -->` bis `<!-- /INHALT -->` (zwei Zeilen)
   - `<!-- INHALT:ablauf -->`, `<!-- INHALT:ueber-mich -->` und
     `<!-- INHALT:kontakt -->` jeweils bis `<!-- /INHALT -->`

3. Ändern Sie nur den Text zwischen diesen Markierungen. Die Markierungen selbst
   und alles darum herum bleiben unverändert.
4. Speichern Sie die Datei und öffnen Sie sie im Browser, um das Ergebnis zu prüfen.

Achten Sie darauf, Überschriften (sie stehen zwischen `<h2>` und `</h2>` bzw.
`<h3>` und `</h3>`), Absätze (zwischen `<p>` und `</p>`) und die Sätze in den
Listenzeilen (zwischen `<span>` und `</span>`) nicht zu verschieben.
Halten Sie die Zeilen kurz: je Leistung ein Satz, je Abschnitt höchstens zwei Sätze.

## Bild tauschen

Die Seite hat zwei Bilder:

- `assets/portrait.jpg`: Porträt im Einstieg (Hochformat, 933 × 1400 px)
- `assets/raum.jpg`: Beratungsraum bei „Über mich" (Querformat, 1200 × 800 px)

Legen Sie Ihr neues Bild unter dem gleichen Namen in `assets/` ab und achten Sie
auf die gleichen Proportionen, damit nichts verzerrt oder abgeschnitten wird.
Das Porträt darf bis etwa 350 KB haben, das Raumbild bis etwa 250 KB. Nach dem
Tausch die Zahlen bei `width` und `height` im `<img>`-Tag an die neuen Maße anpassen.

## Platzhalter ausfüllen

Die Seite enthält Stellen in eckigen Klammern. Ersetzen Sie diese Texte durch die
echten Angaben. Suchen Sie mit der Suchfunktion des Editors nach `[` und arbeiten
Sie alle Stellen ab.

| Nr. | Platzhalter | Ort |
|---|---|---|
| P1 | `[Beruf und Abschluss]` | Über mich, Qualifikationen; `impressum.html` |
| P2 | `[Ausbildung, Jahr]` | Über mich, Qualifikationen |
| P3 | `[Weiterbildung, Jahr]` | Über mich, Qualifikationen |
| P4 | `[Preis pro Sitzung]` | Preiszeile unter den Leistungen |
| P5 | `[Dauer]` | Preiszeile unter den Leistungen (Dauer der Sitzung in Minuten) |
| P6 | `[Dauer]` | Ablauf, Schritt Kennenlernen (Minuten) |
| P7 | `[Preis]` | Ablauf, Schritt Kennenlernen |
| P9 | `[Praxisadresse]` | Kontakt; `impressum.html`; `datenschutz.html` |
| P10 | `[Datum]` | `datenschutz.html` (Stand der Erklärung) |

## Nicht anfassen

- `style.css` (Gestaltung und Farben)
- `script.js` (Menü, Einblendungen und Formular)
- die Kopfzeile mit Navigation in `index.html`, `impressum.html` und
  `datenschutz.html`
- die Markierungen `<!-- INHALT:... -->` und `<!-- /INHALT -->`

## Formular

Das Formular hat vier Felder: Name, E-Mail, Nachricht und das Häkchen für die
Datenschutzerklärung. Das Absenden öffnet das Mailprogramm der Besucherin oder des
Besuchers mit einer vorausgefüllten Nachricht. Soll die Nachricht später direkt über
die Website gesendet werden, wird ein datenschutzkonformer Formulardienst angebunden.
Dafür wird nur der Versandweg ersetzt, die Felder und die Seite bleiben. Vor dem
Wechsel ist die Datenschutzerklärung anzupassen.
