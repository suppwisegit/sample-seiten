# Bearbeiten ohne HTML-Kenntnisse

Diese Website besteht aus festen Dateien. Sie brauchen kein Programm und keinen Build-Schritt. Speichern Sie Änderungen und laden Sie die Seite neu.

## Text ändern

1. Öffnen Sie `index.html` mit einem Texteditor.
2. Suchen Sie den passenden Inhaltsblock. Die Blöcke beginnen zum Beispiel mit `INHALT:leistungen`, `INHALT:leistung-1` bis `INHALT:leistung-5`, `INHALT:preise`, `INHALT:ablauf`, `INHALT:ueber-mich`, `INHALT:faq` und `INHALT:kontakt`.
3. Ändern Sie nur den Text zwischen Anfang und Ende des Blocks. Lassen Sie die Markerzeilen stehen.
4. Speichern Sie die Datei. Ändern Sie keine Überschriften-Kennzeichnungen und keine Klassen.

## Platzhalter ausfüllen

Platzhalter stehen in eckigen Klammern, zum Beispiel `[Preis pro Sitzung]`. Ersetzen Sie jede eckige Klammer durch die echte Angabe. Prüfen Sie danach auch Impressum und Datenschutz.

## Bild tauschen

1. Legen Sie das neue Bild in `assets/` ab.
2. Geben Sie ihm denselben Dateinamen wie das alte Bild, zum Beispiel `portrait.jpg`.
3. Halten Sie dieselbe Proportion ein: `portrait.jpg` ist quadratisch, `raum.jpg` ist breiter als hoch, `praxisraum.jpg` hat 3 zu 2, `notizen.jpg` hat eine Proportion von etwa 4 zu 3.
4. Überschreiben Sie die alte Datei. Die Website verweist bereits auf den Namen.

## Nicht anfassen

Ändern Sie `style.css` und `script.js` nicht. Ändern Sie auch Kopfzeile, Navigation und Fußzeile in `index.html` nicht, es sei denn, eine Adresse oder ein Link soll sich ändern. Die Kopfzeile enthält Menü und Sprungziele.

## Formular später umstellen

Das Formular öffnet heute das Mailprogramm der Besucherin oder des Besuchers. Es sendet keine Daten über die Website. Für einen späteren Betrieb kann ein datenschutzkonformer Formulardienst eingebunden werden. Dann sind die Hinweise im Formular und in `datenschutz.html` anzupassen und die Einwilligung ist auf den neuen Versandweg zu beziehen.

## Vor der Veröffentlichung prüfen

- Alle eckigen Klammern ersetzt
- Echte Telefonnummer statt der Demo-Nummer eingetragen
- Echte Fotos statt Platzhalterbilder eingesetzt
- Impressum und Datenschutz auf den echten Betrieb angepasst
