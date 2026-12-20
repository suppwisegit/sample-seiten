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
| `leistungen` | der Einleitungssatz „Fünf Angebote im Überblick.", die ganze Liste der Leistungen und die Zeile „Noch unsicher? Schreiben Sie mir." |
| `leistung-1` bis `leistung-5` | die fünf Zeilen der Leistungen, je mit Nummer, Titel und Satz |
| `preise` | die Preiszeile und der Satz „Beratung ersetzt keine Psychotherapie." |
| `fuer-wen` | die zwei Blöcke unter „Für wen", je mit Bild, Titel und Satz |
| `ablauf` | der Einleitungssatz und die drei Ablaufschritte |
| `ueber-mich` | die zwei Sätze und die drei Zeilen unter „Qualifikationen" |
| `kontakt` | der Einleitungssatz und die vier Kontaktdaten (E-Mail, Telefon, Praxis, Zeiten) |

Die Liste `leistungen` umschließt auch die fünf einzelnen Zeilen. Für eine Zeile nehmen Sie den eigenen Marker (`leistung-1` bis `leistung-5`); der passende Abschlussmarker ist jeweils der nächste `<!-- /INHALT -->`.

Jede Leistungszeile hat die gleiche Form:

```html
<li><span class="num" aria-hidden="true">01</span><h3>Mediation.</h3><span>Wenn ein Konflikt festgefahren ist und ein Gespräch allein nicht mehr hilft.</span></li>
```

Die Nummer steht in `<span class="num" aria-hidden="true">`. Sie ist nur Schmuck und wird von Vorleseprogrammen übersprungen. Der Titel steht in `<h3>`, der Satz dahinter im zweiten `<span>`. Behalten Sie `<li>`, beide `<span>` und `<h3>` bei. Der Satz in einer Leistung hat höchstens 15 Wörter. Wenn Sie Zeilen umsortieren, passen Sie bitte die Nummern von 01 bis 05 an.

Ein Block unter „Für wen" hat die gleiche Form:

```html
<article class="audience">
  <figure><img src="assets/praxis.jpg" alt="Heller Wohnraum mit Sofa, Pflanzen und großen Fenstern" width="1400" height="934" loading="lazy"></figure>
  <h3>Einzelpersonen und Familien.</h3>
  <p>Für Paare, Eltern und Angehörige, die ein Thema klären möchten.</p>
</article>
```

Ändern Sie den Titel in `<h3>` und den Satz in `<p>`. Das Bild tauschen Sie wie in Abschnitt 3 beschrieben.

Ein Ablaufschritt hat die gleiche Form:

```html
<li class="step"><h3>Kontakt.</h3><p>Sie erreichen mich per E-Mail oder telefonisch.</p></li>
```

Die großen Ziffern 1, 2, 3 vor den Schritten zählt die Seite automatisch, Sie ändern nur den Text.

Die Qualifikationen sind eine Liste mit drei Zeilen der Form `<li>[Ausbildung, Jahr]</li>`. Die Kontaktdaten sind vier Zeilen der Form `<div><dt>E-Mail</dt><dd>kontakt@kerstinschulz.de</dd></div>`; die Adressen in `href="..."` gehören zu den Links.

Die Texte im Seitenanfang (Überschrift, Einleitungssatz und die drei Angaben mit Icon: Ort, online, Termine) stehen ohne Marker. Auch sie lassen sich direkt im Text ändern. Ändern Sie dabei nur die Worte, nicht die Angaben in den spitzen Klammern.

## 2. Platzhalter ausfüllen

Ersetzen Sie jeden Text in eckigen Klammern durch die echte Angabe. Löschen Sie die eckigen Klammern mit, wenn der echte Text eingesetzt ist.

| Nr. | Platzhalter | Ort |
|---|---|---|
| P1 | `[Beruf und Abschluss]` | Über mich, Qualifikationen; `impressum.html` |
| P2 | `[Ausbildung, Jahr]` | Über mich, Qualifikationen |
| P3 | `[Weiterbildung, Jahr]` | Über mich, Qualifikationen |
| P4 | `[Preis pro Sitzung]` | Preiszeile unter den Leistungen |
| P5 | `[Dauer]` | Preiszeile unter den Leistungen (Dauer der Sitzung in Minuten) |
| P6 | `[Dauer]` | Ablauf, Schritt „Kennenlernen" (Dauer in Minuten) |
| P7 | `[Preis]` | Ablauf, Schritt „Kennenlernen" |
| P9 | `[Praxisadresse]` | Kontakt; `impressum.html`; `datenschutz.html` |
| P10 | `[Datum]` | `datenschutz.html`, Stand der Erklärung |

## 3. Bild tauschen

Es gibt sechs Bilder im Ordner `assets/`:

| Datei | Einsatz | Dateimaße und Anzeige |
|---|---|---|
| `portrait.jpg` | Seitenanfang, Porträt auf Sandbeige | Hochformat, 960 × 1400, gezeigt als 4:5 |
| `praxis.jpg` | „Für wen", Einzelpersonen und Familien | Querformat, 1400 × 934, gezeigt als 4:3 |
| `gespraech.jpg` | „Für wen", Organisationen und Teams | Querformat, 1200 × 800, gezeigt als 4:3 |
| `waldlicht.jpg` | Bild-Trenner zwischen „Für wen" und „Ablauf" | Querformat, 1400 × 932, gezeigt als breiter Streifen (auf dem Handy etwa 60 % der Bildschirmhöhe, am Computer etwa 70 %) |
| `raum.jpg` | Über mich | Querformat, 1200 × 800, gezeigt als 4:3 |
| `hero-fenster.jpg` | Bild-Trenner zwischen „Über mich" und „Kontakt" | Hochformat, 1120 × 1400, gezeigt als breiter Streifen |

Speichern Sie das neue Bild unter genau dem gleichen Dateinamen und mit der gleichen Proportion. Die Seite findet das neue Bild dann automatisch. Haben die Maße eine andere Proportion, passen Sie bitte die Zahlen bei `width` und `height` im `<img>` an, damit die Seite beim Laden nicht springt. Die Datei sollte nicht größer als 250 KB sein (das Porträt höchstens 350 KB), die lange Seite höchstens 1800 px.

Die zwei Bild-Trenner zeigen einen Ausschnitt des Bildes. Welcher Ausschnitt sichtbar ist, steht in `style.css` bei `.bleed-wald` und `.bleed-fenster` (`object-position`); melden Sie sich bitte, wenn dort eine andere Stelle des Bildes zu sehen sein soll.

Die alt-Texte der Bilder stehen bei `alt="..."`. Beschreiben Sie dort kurz, was zu sehen ist.

## 4. Bitte nicht anfassen

Ändern Sie nicht:

- die Dateien `style.css` und `script.js`
- die Kopfzeile mit Marke, Navigation und Menüknopf
- die drei kleinen Icons im Seitenanfang (die Zeichnungen in `<svg>...</svg>`); der Text daneben darf geändert werden
- die Marker-Zeilen `<!-- INHALT:... -->` und `<!-- /INHALT -->`
- die Adressen in `href="..."` und `src="..."`
- das Formular (Felder, Fehlermeldungen, Knopf)

Die Navigation hat vier Ziele: Leistungen, Ablauf, Über mich und den Knopf Kontakt. „Für wen" steht bewusst nicht in der Navigation, die Besucherinnen und Besucher erreichen diesen Abschnitt beim Lesen. Wenn ein Text in der Kopfzeile geändert werden soll, melden Sie sich bitte kurz, damit Navigation, Fußzeile und Sprungziele zusammenpassen (die Navigation steht in drei Dateien: `index.html`, `impressum.html`, `datenschutz.html`).

## 5. Formular

Das Formular hat drei Felder (Name, E-Mail, Nachricht) und ein Häkchen für die Datenschutzerklärung. Beim Absenden prüft die Seite die Eingaben und öffnet dann das Mailprogramm der Besucherin oder des Besuchers mit einer vorausgefüllten Nachricht an `kontakt@kerstinschulz.de`. Es sendet also keine Daten über die Website.

Für die echte Veröffentlichung kann später ein datenschutzkonformer Formulardienst angebunden werden. Dann wird der Anfang des Formulars in `index.html` durch den Code des Dienstes ersetzt. Danach müssen die Datenschutzerklärung, der Hinweis unter dem Formular und das Häkchen angepasst werden. Die Texte zwischen den Markern bleiben davon unberührt.
