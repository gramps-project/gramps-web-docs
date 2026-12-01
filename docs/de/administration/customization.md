---
title: Baum anpassen
description: Wie Baumverantwortliche den Namen, die Farben, den App-Titel und die Startseite eines Gramps-Web-Baums für alle Benutzer ändern.
---

Baumverantwortliche und Administratoren können den Namen und das Erscheinungsbild des Baums sowie seine Startseite für alle Benutzer anpassen. Diese Einstellungen findest du in den Abschnitten **Baumeinstellungen** und **Anpassung** der [Administrationseinstellungen](../settings/).

## Name des Stammbaums

:::note
Das Umbenennen des Baums funktioniert nur in einer [Mehrbaum-Konfiguration](../../install_setup/multi-tree/) oder wenn `TREE_ID` in der [Serverkonfiguration](../../install_setup/configuration/) explizit festgelegt ist. Bei einer standardmäßigen Einzelbaum-Installation ohne gesetztes `TREE_ID` wird ein Fehler ausgelöst.
:::

Damit kann der Name der zugrunde liegenden Gramps-Stammbaumdatenbank geändert werden. Gib einen neuen Namen ein und klicke zum Anwenden auf **Umbenennen**.

:::tip
Wenn du nur den in der App-Leiste angezeigten Namen ändern möchtest, ohne die Datenbank umzubenennen, verwende stattdessen die Einstellung [App-Titel](#app-title).
:::

## Informationen zum Forscher

Lege den Namen, die Adresse und die Kontaktdaten des Hauptforschers fest. Diese Informationen werden in Exporte eingebettet (z. B. GEDCOM-Dateien).

## Designfarben

Lege eine benutzerdefinierte **Primärfarbe** und **Akzentfarbe** für die Gramps-Web-Oberfläche fest. Diese Farben werden auf alle Benutzer dieses Baums angewendet und sind unmittelbar nach dem Speichern wirksam.

Verwende die Farbauswahl, um Farben auszuwählen, und klicke anschließend auf **Speichern**. Klicke auf **Zurücksetzen**, um die Standardwerte wiederherzustellen.

## App-Titel

Lege einen benutzerdefinierten Titel für die Anwendung fest. Wenn dieser festgelegt ist, überschreibt er den Stammbaumnamen in der Titelleiste des Browsers und in der oberen App-Leiste.

Gib einen Titel ein und klicke auf **Speichern**. Lass das Feld leer, um den Standardwert (den Stammbaumnamen) zu verwenden.

## Hinweis auf der Startseite

Wähle ein Gramps-**Notiz**-Objekt aus, das auf der Dashboard-Startseite angezeigt werden soll. Der Inhalt der Notiz wird unterhalb der Hauptspalten des Dashboards dargestellt und ist für alle Benutzer sichtbar, die Zugriff auf den Baum haben.

Verwende die Objektauswahl, um nach einer Notiz zu suchen und sie auszuwählen, und speichere anschließend. Klicke auf **Entfernen**, um den aktuellen Hinweis auf der Startseite zu löschen.

## Bild auf der Startseite

Wähle ein Gramps-**Medien**-Objekt aus, das als Bild auf der Dashboard-Startseite angezeigt werden soll. In Kombination mit einem Hinweis auf der Startseite wird das Bild neben dem Hinweistext angezeigt. Ohne Hinweis wird nur das Bild angezeigt.

Verwende die Objektauswahl, um nach einem Medienobjekt zu suchen und es auszuwählen, und speichere anschließend. Klicke auf **Entfernen**, um das aktuelle Bild auf der Startseite zu löschen.

## Einstellungen exportieren/importieren

Einstellungen auf Baumebene (App-Titel, Designfarben, Hinweis/Bild auf der Startseite usw.) können als JSON-Datei exportiert werden, um sie zu sichern oder in eine andere Gramps-Web-Instanz zu kopieren.

- Klicke auf **Einstellungen exportieren**, um die aktuellen Einstellungen als JSON-Datei herunterzuladen.
- Klicke auf **Baumeinstellungen importieren**, um eine zuvor exportierte JSON-Datei hochzuladen und die Einstellungen anzuwenden.
