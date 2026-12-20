# Seite selbst bearbeiten, Variante v5

Diese Anleitung ist für Textänderungen ohne HTML-Kenntnisse. Sie brauchen nur einen Texteditor.

## 1. Text ändern

Öffnen Sie die Datei `index.html` in einem Texteditor.

Suchen Sie nach einem passenden Marker, zum Beispiel:

```html
<!-- INHALT:leistung-2 -->
```

und dem nächsten Abschlussmarker:

```html
<!-- /INHALT -->
```

Ändern Sie nur den Text zwischen diesen beiden Zeilen. Lassen Sie die Marker selbst stehen. Sie müssen nichts an der Technik ändern.

Es gibt diese Marker:

| Marker | Inhalt |
|---|---|
| `leistungen` | die ganze Liste der Leistungen |
| `leistung-1` bis `leistung-5` | die fünf Zeilen der Leistungen |
| `preise` | die Preiszeile unter den Leistungen |
| `fuer-wen` | die zwei Zeilen unter „Für wen“ |
| `ablauf` | die drei Ablaufschritte |
| `ueber-mich` | die zwei Sätze und die drei Zeilen unter „Qualifikationen“ |
| `kontakt` | der Einleitungssatz und die drei Kontaktdaten |

Die Liste `leistungen` umschließt auch die fünf einzelnen Zeilen. Für eine Zeile nehmen Sie den eigenen Marker (`leistung-1` bis `leistung-5`); der passende Abschlussmarker ist jeweils der nächste `<!-- /INHALT -->`.

Jede Listenzeile hat die gleiche Form:

```html
<li><strong>Mediation.</strong> <span>Wenn ein Konflikt festgefahren ist und ein Gespräch allein nicht mehr hilft.</span></li>
```

Der fette Teil ist der Titel, der Satz dahinter steht im `<span>`. Behalten Sie `<li>`, `<strong>` und `<span>` bei. Der Satz in einer Leistung hat höchstens 15 Wörter.

Beim Ablauf steht vor dem Satz noch die Ziffer in einem `<span class="step-num">`. Ändern Sie nur den Text, nicht die Ziffer.

## 2. Platzhalter ausfüllen

Ersetzen Sie jeden Text in eckigen Klammern durch die echte Angabe. Löschen Sie die eckigen Klammern mit, wenn der echte Text eingesetzt ist.

| Nr. | Platzhalter | Ort |
|---|---|---|
| P1 | `[Beruf und Abschluss]` | Über mich, Qualifikationen; `impressum.html` |
| P2 | `[Ausbildung, Jahr]` | Über mich, Qualifikationen |
| P3 | `[Weiterbildung, Jahr]` | Über mich, Qualifikationen |
| P4 | `[Preis pro Sitzung]` | Preiszeile unter den Leistungen |
| P5 | `[Dauer]` | Preiszeile unter den Leistungen (Dauer der Sitzung in Minuten) |
| P6 | `[Dauer]` | Ablauf, Schritt „Kennenlernen“ (Dauer in Minuten) |
| P7 | `[Preis]` | Ablauf, Schritt „Kennenlernen“ |
| P9 | `[Praxisadresse]` | Kontakt; `impressum.html`; `datenschutz.html` |
| P10 | `[Datum]` | `datenschutz.html`, Stand der Erklärung |

## 3. Bild tauschen

Es gibt drei Bilder im Ordner `assets/`:

| Datei | Einsatz | Proportion |
|---|---|---|
| `portrait.jpg` | Hero, Porträt | Hochformat, 960 × 1400 |
| `raum.jpg` | Über mich, Raumbild | Querformat, 1200 × 800 |
| `hero-fenster.jpg` | Ganzseitenbild zwischen „Für wen“ und „Ablauf“ | 1120 × 1400, gezeigt als breiter Streifen |

Speichern Sie das neue Bild unter genau dem gleichen Dateinamen und mit der gleichen Proportion. Die Seite findet das neue Bild dann automatisch. Haben die Maße eine andere Proportion, passen Sie bitte die Zahlen bei `width` und `height` im `<img>` an, damit die Seite beim Laden nicht springt.

Die alt-Texte der Bilder stehen bei `alt="..."`. Beschreiben Sie dort kurz, was zu sehen ist.

## 4. Bitte nicht anfassen

Ändern Sie nicht:

- die Dateien `style.css` und `script.js`
- die Kopfzeile mit Navigation und Menüknopf
- die Marker-Zeilen `<!-- INHALT:... -->` und `<!-- /INHALT -->`
- die Adressen in `href="..."` und `src="..."`
- das Formular (Felder, Fehlermeldungen, Knopf)

Wenn ein Text in der Kopfzeile geändert werden soll, melden Sie sich bitte kurz, damit Navigation und Sprungziele zusammenpassen.

## 5. Formular

Das Formular hat drei Felder (Name, E-Mail, Nachricht) und ein Häkchen für die Datenschutzerklärung. Beim Absenden prüft die Seite die Eingaben und öffnet dann das Mailprogramm der Besucherin oder des Besuchers mit einer vorausgefüllten Nachricht an `kontakt@kerstinschulz.de`. Es sendet also keine Daten über die Website.

Für die echte Veröffentlichung kann später ein datenschutzkonformer Formulardienst angebunden werden. Dann wird der Anfang des Formulars in `index.html` durch den Code des Dienstes ersetzt. Danach müssen die Datenschutzerklärung, der Hinweis unter dem Formular und das Häkchen angepasst werden. Die Texte zwischen den Markern bleiben davon unberührt.
