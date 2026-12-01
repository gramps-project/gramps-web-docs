---
title: Benachrichtigungen
description: Wie du Änderungen durch andere Benutzer und den Fortschritt von Hintergrundaufgaben wie Importen und Berichten in den Benachrichtigungen von Gramps Web verfolgen kannst.
---

Die Glocke in der oberen App-Leiste öffnet die Benachrichtigungen. Ein Abzeichen auf der Glocke zeigt die Anzahl der ungelesenen Benachrichtigungen an. Das Menü listet laufende Aufgaben und die neuesten Benachrichtigungen auf; **Alle anzeigen** öffnet das vollständige Benachrichtigungsprotokoll. Auf kleinen Bildschirmen öffnet die Glocke das Protokoll direkt.

Benachrichtigungen betreffen:

- **Änderungen durch andere Benutzer.** Wenn andere Benutzer den Stammbaum ändern, während du Gramps Web verwendest, wird in einer Benachrichtigung angezeigt, wer was geändert hat, z. B. „Person bearbeiten“ oder „12 Änderungen“. Klicke darauf, um die Änderung im [Änderungsverlauf](../revisions/) zu öffnen. Änderungen, denen kein Gramps-Web-Benutzer zugeordnet ist, z. B. Änderungen, die direkt an einer gemeinsam genutzten Datenbank mit Gramps Desktop vorgenommen wurden, werden ohne Namen angezeigt. Dies ist nur für Benutzer verfügbar, die den Änderungsverlauf sehen können (Mitglieder und höher).
- **Hintergrundaufgaben** – z. B. Importe und Exporte, das Erstellen von Berichten, OCR-Texterkennung, Datenbankaktualisierungen, das Löschen oder Bearbeiten vieler Objekte sowie die Neuerstellung von Suchindizes – zeigen ihren Status an (z. B. ausstehend, gestartet, in Bearbeitung) und benachrichtigen dich, wenn sie abgeschlossen sind oder fehlschlagen.
- **Fehler**, die während deiner Sitzung aufgetreten sind – fehlgeschlagene API-Anfragen, Fehler bei Hintergrundaufgaben, Fehler beim Speichern oder Fehler auf Browserebene.

Abgeschlossene Exporte und Medienarchive können über ihre Benachrichtigung heruntergeladen werden, auch nachdem du die [Exportseite](../../administration/export/) verlassen hast.

Einige Benachrichtigungen enthalten strukturierte Details, z. B. die Fehlermeldung einer fehlgeschlagenen Aufgabe. Wenn du auf einen solchen Eintrag im Benachrichtigungsprotokoll klickst, wird ein Dialog mit einer Aufschlüsselung der Fehlerdaten und einer Schaltfläche **JSON kopieren** geöffnet. Dies ist nützlich, wenn du einen Fehler meldest, da das JSON die genauen Fehlerinformationen vom Server enthält.

Verwende **Alle löschen** im Benachrichtigungsprotokoll, um alle Benachrichtigungen zu verwerfen.

Aufgaben, die den gesamten Stammbaum ändern, z. B. ein Import, eine Wiederherstellung, das Löschen aller Objekte oder die Neuerstellung des Suchindexes, können nicht gleichzeitig ausgeführt werden. Wenn du eine solche Aufgabe startest, während eine andere läuft, wird eine Meldung angezeigt, dass bereits eine andere Aufgabe für diesen Stammbaum ausgeführt wird, und die laufende Aufgabe wird mit ihrem Fortschritt angezeigt.

:::note
Benachrichtigungen werden nur im Speicher gespeichert und beim Neuladen der Seite gelöscht. Gramps Web sucht nur nach Änderungen durch andere Benutzer, solange es geöffnet ist. Daher werden Änderungen, die während deiner Abwesenheit vorgenommen wurden, nicht gemeldet; siehe [Änderungsverlauf](../revisions/).
:::
