# Seite selbst bearbeiten (v4)

Diese Anleitung ist für eine Person ohne HTML-Kenntnisse. Sie brauchen nur einen
Texteditor und die Dateien in diesem Ordner.

## Text ändern

1. Öffnen Sie `index.html` in einem Texteditor.
2. Suchen Sie den Abschnitt, den Sie ändern möchten. Die Inhaltsblöcke sind mit
   Markierungen versehen, zum Beispiel:

   - `<!-- INHALT:leistungen -->` bis `<!-- /INHALT -->`
   - `<!-- INHALT:leistung-1 -->` bis `<!-- /INHALT -->` (Leistung 1 bis 5)
   - `<!-- INHALT:preise -->` bis `<!-- /INHALT -->`
   - `<!-- INHALT:ablauf -->`, `<!-- INHALT:faq -->`, `<!-- INHALT:kontakt -->`
     und `<!-- INHALT:ueber-mich -->` jeweils bis `<!-- /INHALT -->`

3. Ändern Sie nur den Text zwischen diesen Markierungen. Die Markierungen selbst
   und alles darum herum bleiben unverändert.
4. Speichern Sie die Datei und öffnen Sie sie im Browser, um das Ergebnis zu prüfen.

Achten Sie darauf, Überschriften (sie stehen zwischen `<h2>` und `</h2>` bzw.
`<h3>` und `</h3>`) und Absätze (zwischen `<p>` und `</p>`) nicht zu verschieben.

## Bild tauschen

1. Legen Sie Ihr neues Bild unter dem gleichen Namen in `assets/` ab, zum Beispiel
   `assets/portrait.jpg` oder `assets/raum.jpg`.
2. Achten Sie auf die gleichen Proportionen wie bisher (Portrait hochformatig,
   Raum und Notizen querformatig), damit nichts verzerrt oder abgeschnitten wird.
3. Das Bild sollte nicht größer als etwa 250 KB sein. Das Hero-Bild darf bis
   etwa 350 KB haben.

## Platzhalter ausfüllen

Die Seite enthält Stellen in eckigen Klammern, zum Beispiel
`[Preis pro Sitzung eintragen]` oder `[genaue Praxisadresse eintragen]`.
Ersetzen Sie diese Texte durch die echten Angaben. Suchen Sie mit der
Suchfunktion des Editors nach `[` und arbeiten Sie alle Stellen ab.

## Nicht anfassen

- `style.css` (Gestaltung und Farben)
- `script.js` (Menü, Einblendungen und Formular)
- die Kopfzeile mit Navigation in `index.html`, `impressum.html` und
  `datenschutz.html`
- die Markierungen `<!-- INHALT:... -->` und `<!-- /INHALT -->`

## Später: Formular mit Formulardienst

Das Formular öffnet heute das Mailprogramm der Besucherin oder des Besuchers.
Soll die Nachricht später direkt über die Website gesendet werden, wird ein
datenschutzkonformer Formulardienst angebunden. Dafür wird nur der Versandweg
im Formular ersetzt, die Felder und die Seite bleiben. Vor dem Wechsel ist die
Datenschutzerklärung anzupassen.
