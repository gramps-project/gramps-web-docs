---
title: Konto für den Stammbaumbesitzer erstellen
description: So erstellst du das erste Administratorkonto oder Besitzerkonto für einen neuen Gramps-Web-Server, bei Einzelstammbaum- und Mehrstammbaum-Setups.
---

Bevor du Gramps Web verwenden kannst, musst du ein Konto für den Stammbaumbesitzer erstellen. Wenn für einen bestimmten Stammbaum kein Benutzerkonto vorhanden ist, wird ein Formular zum Erstellen eines Kontos angezeigt. Das Formular hängt davon ab, ob der Server für einen einzelnen Stammbaum oder für mehrere Stammbäume eingerichtet ist.

## Einzelstammbaum-Setup: Administratorkonto erstellen

Auf einem Server mit Einzelstammbaum-Setup wird beim Öffnen von Gramps Web ein Formular zum Erstellen eines Administratorkontos angezeigt, wenn noch kein Benutzerkonto vorhanden ist. Der Administrator ist sowohl Besitzer des (einzelnen) Stammbaums als auch Administrator der Installation. Über das Formular kann außerdem die E-Mail-Konfiguration festgelegt werden, die für E-Mail-Benachrichtigungen benötigt wird (z. B. zum Zurücksetzen eines Benutzerpassworts). Wenn die E-Mail-Konfiguration bereits über eine Konfigurationsdatei oder Umgebungsvariablen auf dem Server hinzugefügt wurde, kann dieser Teil des Formulars leer gelassen werden.

Das Passwort muss zweimal eingegeben werden; das Formular kann erst abgesendet werden, wenn beide Eingaben übereinstimmen.

Wenn die Instanz bereits eingerichtet wurde, wird beim Aufrufen der Adresse des Formulars eine Meldung angezeigt, in der du aufgefordert wirst, dich stattdessen mit einem bestehenden Konto anzumelden.

## Mehrstammbaum-Setup: Administratorkonto erstellen

Bei einem Mehrstammbaum-Setup wird dasselbe Formular zum Erstellen eines Administratorkontos angezeigt, wenn keine Benutzer in *irgendeinem Stammbaum* vorhanden sind, d. h. wenn der Server gerade erst erstellt wurde.

## Mehrstammbaum-Setup: Konto für den Stammbaumbesitzer erstellen

Bei einem Mehrstammbaum-Setup ist jeder Benutzer an einen einzelnen Stammbaum gebunden. Auch wenn bereits Benutzer in anderen Stammbäumen vorhanden sind, kann über die Weboberfläche ein Stammbaumbesitzer erstellt werden, wenn *für diesen Stammbaum* noch kein Besitzer existiert.

Das Formular zum Erstellen des Besitzers wird jedoch nicht automatisch auf der Gramps-Web-Startseite angezeigt, die für alle Stammbäume gleich ist. Stattdessen ist es unter `https://my-gramps-instance/firstrun/my-tree-id` erreichbar, wobei `https://my-gramps-instance` die Basisadresse deiner Gramps-Web-Installation und `my-tree-id` die ID deines Stammbaums ist.

Ein möglicher Ablauf für einen Website-Administrator zum Erstellen eines neuen Stammbaums ist:

- Einen Stammbaum über die REST-API erstellen und dabei die Stammbaum-ID des neuen Stammbaums abrufen
- Den Link zum Formular zum Erstellen des Besitzers mit der entsprechenden Stammbaum-ID mit dem vorgesehenen Stammbaumbesitzer teilen

Das Formular zum Erstellen eines Stammbaumbesitzers entspricht dem oben beschriebenen Formular zum Erstellen eines Administrators, ermöglicht jedoch keine Änderung der E-Mail-Konfiguration (die nur Administratoren erlaubt ist).
