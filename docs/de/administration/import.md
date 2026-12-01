---
title: Daten importieren
description: So importierst du einen Stammbaum aus GEDCOM, Gramps XML oder anderen Genealogieprogrammen in Gramps Web und löst häufige Importprobleme.
---

Du kannst einen bestehenden Stammbaum in Gramps Web übernehmen, indem du eine Datei hochlädst, die aus einem anderen Genealogieprogramm, einem Onlinedienst oder aus Gramps Desktop exportiert wurde.

Der Import hat eine eigene Seite, die Stammbaumbesitzern und Administratoren zur Verfügung steht. Öffne sie mit **Stammbaum importieren** im Abschnitt **Daten** der [Administrationseinstellungen](../settings/) (Benutzersymbol in der oberen App-Leiste ▸ Administration). Solange der Stammbaum noch leer ist, führt auch die Schaltfläche **Stammbaum importieren** der Karte „Erste Schritte“ auf der Startseite, im Stammbaum und in den Listen dorthin.

## Welche Datei verwenden?

| Quelle | Stammbaum exportieren als | Dateierweiterung |
|---|---|---|
| Anderes Genealogieprogramm oder Onlinedienst | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Tabellenkalkulation | Gramps CSV | `.csv` |
| Adressbuch | vCard | `.vcf` |

GEDCOM ist das gängige Austauschformat, das fast jedes Genealogieprogramm und jeder Onlinedienst exportieren kann. Suche in deinem Programm oder auf der Website nach einer Option „Exportieren“ oder „Herunterladen“ und wähle GEDCOM, wenn dir mehrere Formate angeboten werden. Die Gramps-Wiki-Seite [Import from another genealogy program](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) enthält Hinweise zu bestimmten Programmen.

Wenn du Gramps Desktop verwendest, wähle Gramps XML (`.gramps`) statt GEDCOM. Es enthält alle Gramps-Daten verlustfrei, und deine Online- und Offline-Stammbäume behalten dieselben Identifikatoren, sodass sie [synchronisiert](../sync/) werden können. Siehe unten [Aus Gramps Desktop](#coming-from-gramps-desktop).

## Eine Stammbaumdatei importieren

1. Öffne die Importseite wie oben beschrieben.
2. Wähle unter „Stammbaum importieren“ deine Datei aus und klicke auf **Importieren**. Der Upload-Fortschritt wird angezeigt.
3. Die Datei wird zunächst gelesen, und ein Dialog „Import bestätigen“ zeigt, wie viele Objekte sie enthält (Personen, Familien, Ereignisse, Orte usw.), sowie den [Bericht](#the-import-report) des Importers, falls vorhanden. Deinem Stammbaum wurde noch nichts hinzugefügt. Prüfe, ob die Anzahl plausibel erscheint, und klicke anschließend auf **Importieren**, um fortzufahren, oder auf **Abbrechen**, um den Vorgang ohne Änderungen abzubrechen. Wenn dein Stammbaum bereits Personen enthält, warnt der Dialog davor, dass der erneute Import derselben Daten Duplikate erzeugt.
4. Der Import wird im Hintergrund ausgeführt und ein Fortschrittsanzeiger wird angezeigt. Sobald die Daten importiert wurden, wird der Suchindex aktualisiert, was bei einem großen Stammbaum eine Weile dauern kann. Wenn der Import fehlschlägt, wird der Grund angezeigt.
5. Wenn der Stammbaum noch keine Hauptperson hat, wirst du aufgefordert, eine auszuwählen.

Wenn der Import abgeschlossen ist, überprüfe das Ergebnis: Vergleiche die Anzahl der Personen im Bereich **Statistiken** auf der Startseite mit der Anzahl in deinem alten Programm und öffne eine dir gut bekannte Familie, um zu prüfen, ob Eltern, Kinder, Daten und Orte wie erwartet übernommen wurden. Wenn die Datei auf Fotos oder andere Mediendateien verweist, füge diese als Nächstes unter [Mediendateien importieren](../import-media/) auf derselben Seite hinzu.

:::caution
Ein regulärer Import ist rein additiv: Er erstellt immer neue Objekte und aktualisiert oder löscht niemals vorhandene Objekte, auch dann nicht, wenn Objekte bereits unter derselben Gramps-ID oder demselben Handle in deinem Stammbaum vorhanden sind. Wenn du dieselbe Datei zweimal importierst – oder eine Datei importierst, deren Daten sich mit bereits im Stammbaum vorhandenen Daten überschneiden –, wird jedes übereinstimmende Objekt dupliziert, anstatt zusammengeführt oder übersprungen zu werden.

Wenn du Änderungen übernehmen musst, die an anderer Stelle an einem bereits importierten Stammbaum vorgenommen wurden, verwende stattdessen [Aus Sicherung wiederherstellen](../backups/#restore-from-backup). Dadurch wird der Stammbaum so ersetzt, dass er der hochgeladenen Datei entspricht, anstatt Daten hinzuzufügen. Dafür ist eine Gramps-XML-Datei oder eine Gramps-Web-Sicherung erforderlich.
:::

## Der Importbericht

Importer melden, was sie nicht vollständig importieren konnten, zum Beispiel GEDCOM-Zeilen, die sie nicht verstanden haben, Verweise auf Datensätze, die in der Datei fehlen, oder ein veraltetes Dateiformat. Der Bericht wird unter **Bericht** sowohl im Bestätigungsdialog als auch nach dem Import angezeigt. Lies ihn vor der Bestätigung durch: Er erklärt oft Probleme, die dir sonst erst später im Stammbaum auffallen würden.

Nicht jede Meldung weist auf ein Problem hin – viele GEDCOM-Dateien enthalten programmspezifische Daten, die zwar gemeldet, aber beibehalten werden; siehe [Programmspezifische Daten](#program-specific-data). Verwende die Schaltflächen neben dem Bericht, um ihn zu kopieren oder als Textdatei herunterzuladen, beispielsweise um im [Forum](../../help/help/) um Hilfe zu bitten.

## Nutzungsbeschränkungen

Der Serveradministrator kann Limits für deinen Stammbaum festlegen (siehe [Serverkonfiguration](../../install_setup/configuration/)). Oben im Abschnitt **Daten** wird die aktuelle Nutzung im Verhältnis zu diesen Limits angezeigt:

- **Personen** – die Anzahl der Personenobjekte im Stammbaum im Vergleich zum konfigurierten Maximum (∞ bei unbegrenzter Anzahl)
- **Medienspeicher** – Gesamtgröße der hochgeladenen Mediendateien im Vergleich zum konfigurierten Speicherkontingent (∞ bei unbegrenztem Speicher)

Ein Import, durch den das Limit für die Anzahl der Personen überschritten würde, wird als Ganzes abgelehnt.

## GEDCOM-Dateien

GEDCOM-5.5.1- und GEDCOM-7-Dateien können importiert werden. Dabei gibt es einige Dinge zu beachten.

### Zeichenkodierung

Eine GEDCOM-5.5.1-Datei gibt ihre Zeichenkodierung im Header an. UTF-8-, UTF-16-, ANSEL- und Windows-(ANSI-)Kodierungen werden unterstützt. Wenn Namen mit Akzenten oder anderen Sonderzeichen nach dem Import fehlerhaft dargestellt werden (zum Beispiel `MÃ¼ller` statt `Müller`), wurde die Datei wahrscheinlich mit einer anderen Kodierung exportiert als der angegebenen. Exportiere die Datei erneut aus deinem alten Programm, und wähle UTF-8, sofern diese Option angeboten wird. [Beginne dann von vorn](#starting-over).

GEDCOM-7-Dateien müssen immer als UTF-8 kodiert sein; andere Dateien werden mit dem Fehler „Ungültige GEDCOM-Datei“ abgelehnt.

### Programmspezifische Daten

Viele Programme fügen GEDCOM eigene Erweiterungen hinzu, die andere Programme nicht verstehen. Gramps verwirft solche Daten nicht stillschweigend: Zeilen, die nicht interpretiert werden können, werden in einer Notiz des Typs „GEDCOM-Import“ gesammelt, die der zugehörigen Person, Familie oder dem sonstigen Objekt zugeordnet wird. Überprüfe diese Notizen, um festzustellen, ob wichtige Daten nicht übernommen wurden.

### Mediendateien

Eine GEDCOM-Datei enthält Verweise auf Mediendateien (beispielsweise Fotos oder gescannte Dokumente), aber nicht die Dateien selbst. Nach dem Import sind die Medienobjekte in deinem Stammbaum vorhanden, ihre Dateien fehlen jedoch. Dies wird unter [Status der Mediendateien](../import-media/#media-file-status) angezeigt. Wie du die Dateien hinzufügst, erfährst du unter [Mediendateien importieren](../import-media/).

## Aus Gramps Desktop

Wenn du Gramps Desktop verwendest, sind zwei Schritte erforderlich, um deine Datenbank vorzubereiten und einen reibungslosen Ablauf sicherzustellen.

1. Datenbank prüfen und reparieren
    - Optional: Erstelle eine Datenbanksicherung, indem du die Datenbank als Gramps XML exportierst.
    - Führe das Werkzeug [Datenbank prüfen und reparieren](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) aus. Es behebt einige interne Inkonsistenzen, die in Gramps Web zu Problemen führen könnten.
2. Medienpfade in relative Pfade umwandeln
    - Verwende den Gramps-Medienverwalter, um [alle Medienpfade von absolut in relativ umzuwandeln](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Beachte, dass auch bei relativen Pfaden Mediendateien außerhalb deines Gramps-Medienverzeichnisses bei der Synchronisierung mit Gramps Web nicht ordnungsgemäß funktionieren.

Exportiere deinen Stammbaum anschließend als Gramps XML (`.gramps`), importiere ihn wie oben beschrieben und [lade deine Mediendateien hoch](../import-media/). Um auf deinem Computer und im Web am selben Stammbaum weiterzuarbeiten, verwende das [Gramps-Web-Sync-Addon](../sync/).

### Warum werden Gramps-XML-Pakete nicht unterstützt?

Gramps XML (`.gramps`) ist zwar das bevorzugte Format für den Datenimport, Gramps-XML-*Pakete* (`.gpkg`) werden von Gramps Web jedoch nicht unterstützt. Der Grund ist, dass die Import- und Exportroutinen für Mediendateien nicht für die Verwendung auf einem Webserver geeignet sind.

## Häufige Probleme

**„Nicht unterstütztes Format“.** Es können nur die [oben](#which-file-to-use) aufgeführten Dateierweiterungen importiert werden. Wenn dein Programm oder Onlinedienst ein ZIP-Archiv bereitgestellt hat, entpacke es und lade die darin enthaltene `.ged`-Datei hoch.

**Alles erscheint doppelt.** Dieselbe Datei wurde zweimal importiert. Da Importe niemals zusammengeführt werden, [beginne von vorn](#starting-over).

**Fehlerhafte Sonderzeichen.** Siehe [Zeichenkodierung](#character-encoding).

**Fotos fehlen.** Siehe [Mediendateien importieren](../import-media/).

### Von vorn beginnen

Wenn ein Import fehlgeschlagen ist oder du etwas in deinem alten Programm korrigieren und erneut importieren möchtest, leere zunächst den Stammbaum mit [Alle Objekte löschen](#delete-all-objects) und importiere anschließend die korrigierte Datei. Beachte, dass dadurch auch alle Änderungen gelöscht werden, die du seit dem Import in Gramps Web vorgenommen hast.

### Alle Objekte löschen

:::danger
Das Löschen von Objekten ist **nicht rückgängig zu machen**. Erstelle vor dem Fortfahren eine [Sicherung](../backups/).
:::

**Alle Objekte löschen** findest du im Abschnitt **Gefahrenzone** der [Administrationseinstellungen](../settings/). Wenn du auf **Löschen** klickst, wird ein Dialog geöffnet, in dem du auswählen kannst, was gelöscht werden soll:

- **Alle Objekte** – leert den Stammbaum vollständig
- **Bestimmte Objekttypen** – beispielsweise nur Ereignisse oder nur Medienobjekte

Du wirst aufgefordert, dich zur Bestätigung der Aktion erneut zu authentifizieren (erneut anzumelden). Der Löschvorgang wird als Hintergrundaufgabe ausgeführt und ein Fortschrittsanzeiger wird angezeigt.

:::caution
Das Löschen nur einer Teilmenge von Objekttypen (statt aller Objekte auf einmal) kann bei großen Stammbäumen sehr lange dauern, da der Server alle Beziehungen zwischen den Objekten prüfen und aktualisieren muss.
:::
