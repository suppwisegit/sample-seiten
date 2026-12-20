# Bearbeiten ohne HTML-Kenntnisse

Diese Website besteht aus festen Dateien. Sie brauchen kein Programm und keinen Build-Schritt. Speichern Sie Änderungen und laden Sie die Seite neu.

## Text ändern

1. Öffnen Sie `index.html` mit einem Texteditor.
2. Suchen Sie den passenden Inhaltsblock. Die Blöcke beginnen mit `INHALT:leistungen`, `INHALT:leistung-1` bis `INHALT:leistung-5`, `INHALT:preise`, `INHALT:fuer-wen`, `INHALT:ablauf`, `INHALT:ueber-mich` und `INHALT:kontakt`.
3. Ändern Sie nur den Text zwischen Anfang und Ende des Blocks. Lassen Sie die Markerzeilen stehen.
4. Speichern Sie die Datei. Ändern Sie keine Überschriften-Kennzeichnungen und keine Klassen.

Halten Sie die Sätze kurz: je Leistung ein Satz, je Ablaufschritt ein Satz. Die Seite lebt von wenigen Worten.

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

Auf der Seite sind zwei Bilder:

1. `assets/portrait.jpg`: das Porträt im Einstieg, quadratisch (560 x 560 Pixel).
2. `assets/praxisraum.jpg`: der Beratungsraum unter Über mich, 3 zu 2 (1200 x 800 Pixel).

Legen Sie das neue Bild in `assets/` ab, geben Sie ihm denselben Dateinamen, halten Sie die Proportion ein und überschreiben Sie die alte Datei. Die Website verweist bereits auf den Namen.

## Nicht anfassen

Ändern Sie `style.css` und `script.js` nicht. Ändern Sie auch Kopfzeile, Navigation und Fußzeile in `index.html` nicht, es sei denn, eine Adresse oder ein Link soll sich ändern. Die Kopfzeile enthält Menü und Sprungziele.

## Formular später umstellen

Das Formular fragt nur Name, E-Mail-Adresse und Nachricht ab und öffnet heute das Mailprogramm der Besucherin oder des Besuchers. Es sendet keine Daten über die Website. Für einen späteren Betrieb kann ein datenschutzkonformer Formulardienst eingebunden werden. Dann sind die Hinweise unter dem Formular und in `datenschutz.html` anzupassen und die Einwilligung ist auf den neuen Versandweg zu beziehen.

## Vor der Veröffentlichung prüfen

- Alle eckigen Klammern ersetzt
- Echte Telefonnummer statt der Nummer aus dem Entwurf eingetragen
- Echte Fotos statt Platzhalterbilder eingesetzt, Bildnachweise im Impressum ergänzt
- Impressum und Datenschutz auf den echten Betrieb angepasst
