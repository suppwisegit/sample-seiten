# Seite selbst bearbeiten, Variante v5

Diese Anleitung ist für Textänderungen ohne HTML-Kenntnisse. Sie brauchen nur einen Texteditor.

## 1. Text ändern

Öffnen Sie die Datei `index.html` in einem Texteditor.

Suchen Sie nach einem passenden Marker, zum Beispiel:

```html
<!-- INHALT:leistung-1 -->
```

und dem nächsten Marker:

```html
<!-- /INHALT -->
```

Ändern Sie nur den Text zwischen diesen beiden Zeilen. Lassen Sie die Marker selbst stehen. Sie müssen nichts an der Technik ändern.

Es gibt Marker für jede einzelne Leistung (`leistung-1` bis `leistung-5`), für die Kosten (`preise`), für den Ablauf (`ablauf`), für „Über mich“ (`ueber-mich`), für die häufigen Fragen (`faq`) und für den Kontakt (`kontakt`).

## 2. Platzhalter ausfüllen

Ersetzen Sie jeden Text in eckigen Klammern durch die echte Angabe, zum Beispiel den Preis, die Sitzungsdauer oder die genaue Praxisadresse. Löschen Sie die eckigen Klammern mit, wenn der echte Text eingesetzt ist.

## 3. Bild tauschen

Speichern Sie das neue Bild im Ordner `assets/` unter genau dem gleichen Dateinamen wie das alte Bild und mit der gleichen Proportion, zum Beispiel `portrait.jpg` für ein Hochformat oder `praxis.jpg` für ein Querformat. Die Seite findet das neue Bild dann automatisch.

## 4. Bitte nicht anfassen

Ändern Sie nicht:

- die Dateien `style.css` und `script.js`
- die Kopfzeile mit Navigation und Menüknopf
- die Marker-Zeilen `<!-- INHALT:... -->` und `<!-- /INHALT -->`
- die Adressen in `href="..."` und `src="..."`

Wenn ein Text in der Kopfzeile geändert werden soll, melden Sie sich bitte kurz, damit Navigation und Sprungziele zusammenpassen.

## 5. Später: Formular mit eigenem Dienst

Das Formular öffnet heute das Mailprogramm der Besucherin oder des Besuchers. Es sendet also keine Daten über die Website.

Für die echte Veröffentlichung kann später ein datenschutzkonformer Formulardienst angebunden werden. Dann wird nur der Anfang des Formulars in `index.html` durch den Code des Dienstes ersetzt. Danach müssen die Datenschutzerklärung und der Hinweistext im Formular angepasst werden. Die Texte zwischen den Markern bleiben davon unberührt.
