# Seite selbst bearbeiten (v4)

Diese Anleitung ist für eine Person ohne HTML-Kenntnisse. Sie brauchen nur einen
Texteditor und die Dateien in diesem Ordner. Die Seite ist die visuelle Fassung vom
20.12.2026: kurze Texte in sechs Abschnitten, fünf Fotos (darunter ein Bild in voller
Breite), ein Kartenraster bei den Leistungen und eine Fußzeile mit drei Spalten.

## Text ändern

1. Öffnen Sie `index.html` in einem Texteditor.
2. Suchen Sie den Abschnitt, den Sie ändern möchten. Die Inhaltsblöcke sind mit
   Markierungen versehen, zum Beispiel:

   - `<!-- INHALT:leistungen -->` bis `<!-- /INHALT -->` (Überschrift, der Satz
     „Fünf Angebote im Überblick.", das Kartenraster mit allen sechs Karten und die
     Preiszeile)
   - `<!-- INHALT:leistung-1 -->` bis `<!-- /INHALT -->` (Leistung 1 bis 5, je eine
     Karte mit Nummer, Titel und einem Satz)
   - `<!-- INHALT:kontakt-karte -->` bis `<!-- /INHALT -->` (die sechste Karte
     „Noch unsicher?" mit dem Link „Schreiben Sie mir.")
   - `<!-- INHALT:preise -->` bis `<!-- /INHALT -->` (Preiszeile und der kleine Satz
     „Beratung ersetzt keine Psychotherapie.")
   - `<!-- INHALT:fuer-wen -->` bis `<!-- /INHALT -->` (eigener Abschnitt mit
     Überschrift und zwei Blöcken, je ein Bild, ein Titel und ein Satz)
   - `<!-- INHALT:ablauf -->`, `<!-- INHALT:ueber-mich -->` und
     `<!-- INHALT:kontakt -->` jeweils bis `<!-- /INHALT -->`

3. Ändern Sie nur den Text zwischen diesen Markierungen. Die Markierungen selbst
   und alles darum herum bleiben unverändert.
4. Speichern Sie die Datei und öffnen Sie sie im Browser, um das Ergebnis zu prüfen.

Achten Sie darauf, Überschriften (sie stehen zwischen `<h2>` und `</h2>` bzw. `<h3>`
und `</h3>`) und Absätze (zwischen `<p>` und `</p>`) nicht zu verschieben. Halten Sie
die Zeilen kurz: je Karte und je Ablaufschritt ein Satz.

Besonderheiten dieser Fassung:

- Die Nummern der fünf Leistungskarten stehen in Zeilen der Form
  `<span class="card-num" aria-hidden="true">01</span>`. Die Zahl gehört zur
  Gestaltung, ändern Sie sie nicht.
- Die Ziffern 1, 2, 3 im Ablauf werden automatisch vergeben. Sie stehen nicht im Text.
- Der Abschnitt „Für wen" ist ein eigener Abschnitt direkt unter den Leistungen.
- Der Link „Schreiben Sie mir." auf der sechsten Karte führt zum Kontaktformular
  (`href="#kontakt"`). Bleibt er erhalten.
- Die Zeilen „E-Mail", „Telefon", „Praxis" und „Zeiten" im Kontakt stehen in vier
  Blöcken der Form `<dt>...</dt><dd>...</dd>`. Die Überschrift steht im ersten Teil,
  der Inhalt im zweiten.

## Bild tauschen

Die Seite hat fünf Bilder im Ordner `assets/`:

| Datei | Ort auf der Seite | Dateimaße | Höchstens |
|---|---|---|---|
| `portrait.jpg` | Einstieg (Hochformat, 4:5 mobil) | 933 × 1400 px | 350 KB |
| `praxis.jpg` | „Für wen", Einzelpersonen und Familien | 1200 × 800 px | 250 KB |
| `gespraech.jpg` | „Für wen", Organisationen und Teams | 1200 × 800 px | 250 KB |
| `natur.jpg` | Bild in voller Breite zwischen „Für wen" und „Ablauf" | 1200 × 800 px | 250 KB |
| `raum.jpg` | „Über mich" | 1200 × 800 px | 250 KB |

Legen Sie Ihr neues Bild unter dem gleichen Namen in `assets/` ab und achten Sie
auf die gleichen Proportionen, damit nichts verzerrt oder abgeschnitten wird. Die lange
Seite darf höchstens 1800 px messen. Nach dem Tausch die Zahlen bei `width` und
`height` im `<img>`-Tag an die neuen Maße anpassen. Den Beschreibungstext im
`alt="..."` können Sie ebenfalls anpassen; er sollte kurz und sachlich sein.

## Noch fehlende Angaben ausfüllen

Die Seite enthält noch fehlende Angaben in eckigen Klammern. Ersetzen Sie diese
Texte durch die echten Angaben. Suchen Sie mit der Suchfunktion des Editors nach `[` und arbeiten
Sie alle Stellen ab.

| Nr. | Angabe | Ort |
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
- die Kopfzeile mit Navigation und die Fußzeile in `index.html`, `impressum.html`
  und `datenschutz.html`
- die Zeilen mit den drei kleinen Bildzeichen (Strich-Icons) im Einstieg und auf der
  sechsten Karte; sie beginnen mit `<svg` und enden mit `</svg>`
- die Markierungen `<!-- INHALT:... -->` und `<!-- /INHALT -->`

## Formular

Das Formular hat vier Felder: Name, E-Mail, Nachricht und das Häkchen für die
Datenschutzerklärung. Das Absenden öffnet das Mailprogramm der Besucherin oder des
Besuchers mit einer vorausgefüllten Nachricht. Soll die Nachricht später direkt über
die Website gesendet werden, wird ein datenschutzkonformer Formulardienst angebunden.
Dafür wird nur der Versandweg ersetzt, die Felder und die Seite bleiben. Vor dem
Wechsel ist die Datenschutzerklärung anzupassen.
