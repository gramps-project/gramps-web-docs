---
title: Daten exportieren
description: So exportierst du einen Stammbaum aus Gramps Web als Gramps XML, GEDCOM oder in anderen Formaten und lädst alle Mediendateien herunter.
---

Auf der Exportseite kannst du die Stammbaumdaten in verschiedenen Formaten sowie ein Archiv aller Mediendateien herunterladen.

## Den Stammbaum als Gramps XML exportieren

Um eine Kopie der Stammbaumdaten zu erhalten, öffne die Exportseite in Gramps Web und wähle das Format Gramps XML aus. Klicke auf **Generieren**, um die Datei zu erstellen, und anschließend auf **Herunterladen**, sobald sie bereit ist. Bei einem großen Stammbaum kann das Erstellen der Datei einige Zeit dauern. Du kannst die Seite in der Zwischenzeit verlassen und die Datei später über ihren Eintrag in den [Benachrichtigungen](../../user-guide/notifications/) herunterladen.

Beachte, dass der Export keine privaten Datensätze enthält, wenn dein Gramps-Web-Benutzer nicht die Berechtigung hat, private Datensätze anzuzeigen.

## Deinen Stammbaum sichern

Vollständige Sicherungen des Stammbaums – einschließlich seiner Einstellungen und Benutzer – werden unter [Sichern und Wiederherstellen](../backups/) beschrieben. Ein Gramps-XML-Export kann nur als Sicherung der Stammbaumdaten dienen und über [Aus Sicherung wiederherstellen](../backups/#restore-from-backup) wiederhergestellt werden.

## Deinen Stammbaum mit Benutzern anderer Genealogieprogramme teilen

Wenn die Weitergabe genealogischer Daten als Gramps XML nicht möglich ist, kannst du auch eine GEDCOM-Datei exportieren. Beachte, dass diese nicht als Sicherung deines Gramps-Web-Stammbaums geeignet ist.

Wähle **GEDCOM 7**, wenn das andere Programm dieses Format importieren kann, andernfalls **GEDCOM 5.5.1** – das kann fast jedes Genealogieprogramm. Nach einem GEDCOM-7-Export listet die Seite Daten auf, die nicht in die Datei geschrieben werden konnten.

Die GEDCOM-Datei verweist auf deine Mediendateien, enthält sie aber nicht. Um sie ebenfalls weiterzugeben, erstelle zusätzlich ein [Medienarchiv](#back-up-your-media-files).

## Deine Mediendateien sichern

Um deine Mediendateien zu sichern, kannst du auf der Exportseite ein ZIP-Archiv mit allen Mediendateien erstellen und herunterladen.

Beachte, dass dies insbesondere bei großen Stammbäumen eine aufwendige Operation für den Server sein kann und nur durchgeführt werden sollte, wenn sie unbedingt erforderlich ist. Deshalb ist die Anzahl der Medienarchive, die erstellt werden können, begrenzt (standardmäßig auf eines pro Stunde). Wenn du das Limit erreichst, wird es in der Fehlermeldung angezeigt.

Eine bessere Möglichkeit, deine Mediendateien regelmäßig zu sichern, besteht darin, das [Gramps-Web-Sync-Addon](../sync/) zu verwenden (das selbst keine Sicherungslösung ist) und inkrementelle Sicherungen auf deinem lokalen Computer zu erstellen.

In beiden Fällen enthält der Export keine Dateien privater Medienobjekte, wenn dein Gramps-Web-Benutzer nicht die Berechtigung hat, private Datensätze anzuzeigen.

## Zu einer anderen Gramps-Web-Instanz wechseln

Gramps Web bindet dich nicht an einen bestimmten Anbieter. Du kannst jederzeit zu einer anderen Gramps-Web-Instanz wechseln, ohne Daten zu verlieren und ohne direkten Zugriff auf einen der beiden Server zu benötigen.

Führe für eine vollständige Migration die folgenden Schritte aus (vorausgesetzt, du verfügst über Berechtigungen als Stammbaumbesitzer):

1. Gehe zur Exportseite und exportiere deinen Stammbaum als Gramps-XML-Datei (`.gramps`). Wenn du das [Sync-Addon](../sync/) verwendest, kannst du den Export auch in Gramps Desktop erstellen.
2. Erstelle und lade auf der Exportseite ein Medienarchiv herunter. Wenn du das [Sync-Addon](../sync/) verwendest, kannst du stattdessen einfach deinen lokalen Gramps-Medienordner als ZIP-Archiv packen.
3. Gehe zu Einstellungen > Administration > Benutzer verwalten und klicke auf die Schaltfläche „Benutzerdetails exportieren“. Dadurch wird eine JSON-Datei heruntergeladen.
4. Öffne in der neuen Gramps-Web-Instanz die [Importseite](../import/). Importiere die in Schritt 1 exportierte `.gramps`-Datei.
5. Lade auf der Importseite der neuen Gramps-Web-Instanz das Medienarchiv (ZIP) unter [Mediendateien importieren](../import-media/) hoch.
6. Gehe zu Einstellungen > Administration > Benutzer verwalten in der neuen Gramps-Web-Instanz. Klicke auf die Schaltfläche „Benutzerkonten importieren“ und lade die in Schritt 3 heruntergeladene JSON-Datei hoch.

Beachte, dass deine Benutzerkonten zwar migriert werden, alle deine Benutzer jedoch neue Passwörter festlegen müssen, indem sie den Link „Passwort vergessen“ verwenden, da Passwörter verschlüsselt gespeichert und nicht exportiert werden können.
