---
title: Sichern und Wiederherstellen
description: Wie Besitzer eines Stammbaums Sicherungen eines Stammbaums einschließlich seiner Einstellungen und Benutzer in Gramps Web erstellen, herunterladen und wiederherstellen.
---

Besitzer eines Stammbaums können im Abschnitt **Sicherungen** der [Administrationseinstellungen](../settings/) Sicherungen des Stammbaums erstellen, herunterladen und wiederherstellen.

Eine Sicherung enthält die Daten des Stammbaums einschließlich privater Datensätze, die Einstellungen des Stammbaums und die Benutzer des Stammbaums. Mediendateien sind nicht enthalten; siehe [Mediendateien sichern](../export/#back-up-your-media-files).

## Gespeicherte Sicherungen

Wenn der Serveradministrator ein Sicherungsverzeichnis (`BACKUP_DIR`, siehe [Serverkonfiguration](../../install_setup/configuration/)) festgelegt hat, können Sicherungen auf dem Server gespeichert werden. Andernfalls wird im Abschnitt ein Hinweis angezeigt, dass das Speichern von Sicherungen nicht konfiguriert ist, und es steht nur die Wiederherstellung aus einer hochgeladenen Datei zur Verfügung.

Klicke auf **Sicherung erstellen...**, um eine Sicherung zu erstellen. Sie wird als Hintergrundaufgabe erstellt und erscheint anschließend in der Liste der gespeicherten Sicherungen mit ihrem Datum, der Anzahl der Personen und ihrer Größe. Der Server behält nur die neuesten Sicherungen (standardmäßig fünf) und löscht ältere automatisch. Auch die Anzahl der Sicherungen, die pro Tag erstellt werden können, ist begrenzt.

Für jede gespeicherte Sicherung kannst du:

- sie als `.tar`-Datei **herunterladen**, zum Beispiel um anderweitig eine Kopie aufzubewahren.
- sie wie unten beschrieben **wiederherstellen**.
- sie nach einer Bestätigung **löschen**.

Eine Sicherung, die mit einer neueren Version von Gramps Web als der auf dem Server ausgeführten Version erstellt wurde, wird mit einem Warnsymbol gekennzeichnet und kann nicht wiederhergestellt werden.

## Aus einer Sicherung wiederherstellen

Stellt den Stammbaum aus einer gespeicherten Sicherung oder einer hochgeladenen Datei wieder her. Um eine gespeicherte Sicherung wiederherzustellen, klicke auf die Schaltfläche zum Wiederherstellen neben der Sicherung. Um eine Datei wiederherzustellen, wähle eine Gramps-Web-Sicherung (`.tar`) oder eine Gramps-XML-Datei (`.gramps`) aus und klicke auf **Wiederherstellen**.

:::danger
Das Wiederherstellen der Daten ersetzt die vorhandenen Daten vollständig und führt keine Zusammenführung durch. Jedes vorhandene Objekt, das nicht in der Sicherung enthalten ist, wird gelöscht.
:::

Bei einer Gramps-Web-Sicherung zeigt ein Dialog an, wann die Sicherung erstellt wurde, für welchen Stammbaum und mit welcher Version, und ermöglicht dir auszuwählen, welche Teile wiederhergestellt werden sollen:

- **Daten** – die Objekte des Stammbaums
- **Stammeinstellungen** – die Einstellungen der Administrationsseite, etwa Designfarben, App-Titel und Hinweis auf der Startseite
- **Benutzer** – die Benutzer des Stammbaums

Klicke auf **Vorschau**, um zu sehen, was durch die Wiederherstellung geändert würde. Eine Gramps-XML-Datei enthält nur Daten, daher beginnt die Vorschau bei einer solchen Datei sofort. Du wirst aufgefordert, dich erneut zu authentifizieren, wenn deine Sitzung nicht mehr aktuell genug ist. Die Vorschau wird als Hintergrundaufgabe ausgeführt und öffnet nach Abschluss einen Dialog, der die Änderungen nach Objekttyp zusammenfasst (Personen, Familien, Ereignisse, Orte, Zitate, Quellen, Archive, Medienobjekte, Notizen, Etiketten) sowie – sofern ausgewählt – für die Stammeinstellungen und Benutzer:

- **Hinzufügen** – Objekte, die in der Sicherung vorhanden, aber im aktuellen Stammbaum nicht vorhanden sind
- **Aktualisieren** – Objekte, die in beiden vorhanden sind, sich aber unterscheiden
- **Löschen** – Objekte im aktuellen Stammbaum, die in der Sicherung nicht vorhanden sind
- **Unverändert** – Objekte, die in beiden identisch sind

Wenn Objekte gelöscht würden, warnt der Dialog davor und zeigt deren Anzahl an. Überprüfe die Zusammenfassung und klicke anschließend auf **Wiederherstellen**, um die Änderungen anzuwenden, oder auf **Abbrechen**, um den Vorgang abzubrechen.

Nach der Wiederherstellung werden die Benutzer aufgelistet, die aus der Sicherung hinzugefügt wurden. Sie erhalten ein zufälliges Passwort und müssen ihr Passwort daher zurücksetzen, bevor sie sich anmelden können. Benutzer, die bereits auf dem Server vorhanden sind, werden niemals geändert. Außerdem werden Medienobjekte aufgelistet, deren Dateien auf dem Server fehlen. Lade sie über [Mediendateien importieren](../import-media/) hoch.

:::note
Beim Wiederherstellen von Daten werden nur Objektdaten und Medienreferenzen wiederhergestellt. Die Binärdateien der Mediendateien selbst sowie Metadaten des Stammbaums (Standardperson, Lesezeichen, Namensgruppen) sind davon nicht betroffen.
:::

:::tip
Verwende diese Funktion, um einen Stammbaum auf eine bekannte funktionierende Sicherung zurückzusetzen, zum Beispiel nach einem fehlerhaften Import oder einer unerwünschten Massenbearbeitung.
:::

## Gramps XML als Sicherung

Wenn das Speichern von Sicherungen nicht verfügbar ist oder du nur eine Kopie der Daten des Stammbaums aufbewahren möchtest, [exportiere](../export/) den Stammbaum als Gramps XML. Eine solche Datei kann ebenfalls über [Aus einer Sicherung wiederherstellen](#restore-from-backup) wiederhergestellt werden.

Beachte, dass der Export keine vollständige Sicherung ist, wenn dein Gramps-Web-Benutzer nicht berechtigt ist, private Datensätze anzuzeigen, da er dann keine privaten Datensätze enthält.
