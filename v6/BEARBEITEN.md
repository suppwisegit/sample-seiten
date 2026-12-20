# Bearbeiten ohne HTML-Kenntnisse

Diese Website besteht aus festen Dateien. Sie brauchen kein Programm und keinen Build-Schritt. Speichern Sie Änderungen und laden Sie die Seite neu.

## Text ändern

1. Öffnen Sie `index.html` mit einem Texteditor.
2. Suchen Sie den passenden Inhaltsblock. Die Blöcke beginnen mit `INHALT:leistungen`, `INHALT:leistung-1` bis `INHALT:leistung-5`, `INHALT:kontakt-karte`, `INHALT:preise`, `INHALT:fuer-wen`, `INHALT:ablauf`, `INHALT:ueber-mich` und `INHALT:kontakt`.
3. Ändern Sie nur den Text zwischen Anfang und Ende des Blocks. Lassen Sie die Markerzeilen stehen.
4. Speichern Sie die Datei. Ändern Sie keine Überschriften-Kennzeichnungen und keine Klassen.

Was in den Blöcken steht:

| Block | Inhalt |
|---|---|
| `INHALT:leistung-1` bis `INHALT:leistung-5` | je ein Angebot mit Nummer, Titel und einem Satz; die Nummern 01 bis 05 sind Dekoration |
| `INHALT:kontakt-karte` | die sechste Zeile des Registers: „Noch unsicher? Schreiben Sie mir.", der Link führt zum Kontaktformular |
| `INHALT:leistungen` | das ganze Register mit den fünf Zeilen und der Kontakt-Karte |
| `INHALT:preise` | Preiszeile und der Hinweis „Beratung ersetzt keine Psychotherapie." |
| `INHALT:fuer-wen` | die beiden Flächen „Einzelpersonen und Familien" und „Organisationen und Teams", je ein Satz |
| `INHALT:ablauf` | der ganze Abschnitt mit Überschrift, Einleitungssatz und drei Schritten; die großen Ziffern sind Dekoration |
| `INHALT:ueber-mich` | der ganze Abschnitt mit Überschrift, zwei Sätzen und den drei Qualifikationszeilen |
| `INHALT:kontakt` | der ganze Abschnitt mit Kontaktdaten (E-Mail, Telefon, Praxis, Zeiten) und Formular |

Einige Texte stehen direkt in der Datei, ohne eigenen Block: die Kopfzeile, die Überschrift und der Einladungssatz im Einstieg, die Fakten-Zeile darunter (Ort, online, Termine nach Vereinbarung), der Satz unter der Überschrift „Leistungen" („Fünf Angebote im Überblick.") und die Fußzeile. Suchen Sie den Text und ändern Sie ihn direkt.

Halten Sie die Sätze kurz: je Leistung ein Satz, je Ablaufschritt ein Satz, je Zielgruppe ein Satz. Die Seite lebt von wenigen Worten.

## Platzhalter ausfüllen

Platzhalter stehen in eckigen Klammern. Ersetzen Sie jede eckige Klammer durch die echte Angabe.

| Platzhalter | Steht in |
|---|---|
| `[Beruf und Abschluss]`, `[Ausbildung, Jahr]`, `[Weiterbildung, Jahr]` | Über mich, Qualifikationen; `[Beruf und Abschluss]` auch im Impressum |
| `[Preis pro Sitzung]`, `[Dauer]` | Preiszeile unter den Leistungen |
| `[Dauer]`, `[Preis]` | Ablauf, Schritt Kennenlernen |
| `[Praxisadresse]` | Kontakt, Impressum, Datenschutz |
| `[Datum]` | Datenschutz, Stand der Erklärung |

## Bild tauschen

Auf der Seite sind vier Bilder:

1. `assets/portrait.jpg`: das Porträt im Einstieg, quadratisch (560 x 560 Pixel). Auf dem Handy wird es im Verhältnis 4 zu 5 gezeigt, am Computer quadratisch.
2. `assets/hero-fenster.jpg`: das Bild in voller Breite zwischen „Für wen" und „Ablauf", 3 zu 2 (1200 x 800 Pixel).
3. `assets/praxisraum.jpg`: der Beratungsraum unter Über mich, 3 zu 2 (1200 x 800 Pixel).
4. `assets/notizen.jpg`: die schreibende Hand im Kontaktbereich, links über den Kontaktdaten, 4 zu 3 (1000 x 750 Pixel). Es ist nur auf Tablet und Computer sichtbar.

Legen Sie das neue Bild in `assets/` ab, geben Sie ihm denselben Dateinamen und überschreiben Sie die alte Datei. Achten Sie darauf:

- gleiche Proportion und ähnlicher Ausschnitt, damit das Motiv nicht abgeschnitten wird
- JPEG, lange Seite höchstens 1800 Pixel, höchstens 250 KB (das Porträt höchstens 350 KB)
- passen Sie die Angaben `width` und `height` im zugehörigen `<img>` an die neuen Bildmaße an
- der Text bei `alt` beschreibt das Bild in wenigen Worten

## Nicht anfassen

Ändern Sie `style.css` und `script.js` nicht. Ändern Sie auch Kopfzeile, Navigation und Fußzeile in `index.html`, `impressum.html` und `datenschutz.html` nicht, es sei denn, eine Adresse oder ein Link soll sich ändern. Die Kopfzeile enthält Menü und Sprungziele.

## Formular später umstellen

Das Formular fragt nur Name, E-Mail-Adresse und Nachricht ab und öffnet heute das Mailprogramm der Besucherin oder des Besuchers. Es sendet keine Daten über die Website. Für einen späteren Betrieb kann ein datenschutzkonformer Formulardienst eingebunden werden. Dann sind die Hinweise unter dem Formular und in `datenschutz.html` anzupassen und die Einwilligung ist auf den neuen Versandweg zu beziehen.

## Vor der Veröffentlichung prüfen

- Alle eckigen Klammern ersetzt
- Echte Telefonnummer statt der Nummer aus dem Entwurf eingetragen
- Echte Fotos statt Platzhalterbilder eingesetzt, Bildnachweise für alle vier Fotos im Impressum ergänzt
- Impressum und Datenschutz auf den echten Betrieb angepasst
