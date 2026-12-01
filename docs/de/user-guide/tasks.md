---
title: Die integrierte Aufgabenverwaltung verwenden
description: So planst, priorisierst und dokumentierst du deine genealogische Forschung mit der integrierten Aufgabenverwaltung von Gramps Web.
---

Gramps Web enthält ein integriertes Werkzeug zur Verwaltung genealogischer Aufgaben. Es soll Forschenden ermöglichen, ihre Aufgaben zu planen und zu priorisieren, aber auch zu dokumentieren. Deshalb werden Aufgaben in der Gramps-Datenbank als Quellen dargestellt. Nach Abschluss einer Aufgabe können die zugehörigen Inhalte als Quelle dienen, die den Forschungsprozess dokumentiert.

## Grundlagen der Aufgaben

Aufgaben haben die folgenden Eigenschaften:

- Status. Dieser kann „Offen“, „In Bearbeitung“, „Blockiert“ oder „Erledigt“ sein
- Priorität. Diese kann „Niedrig“, „Mittel“ oder „Hoch“ sein
- Etiketten. Die Etiketten sind normale Gramps-Etiketten der zugrunde liegenden Quelle. (Beachte, dass alle Aufgaben zusätzlich das Etikett `ToDo` haben, um sie als Aufgaben zu kennzeichnen. Dieses Etikett wird jedoch in der Aufgabenliste ausgeblendet, um eine überladene Darstellung zu vermeiden.)
- Titel. Wird in der Aufgabenliste angezeigt
- Beschreibung. Ein Rich-Text-Feld, das zur Beschreibung der Problemstellung, aber auch zur Dokumentation von Fortschritten verwendet werden kann
- Medien. Alle Mediendateien, die an die Aufgabe angehängt sind

## Eine Aufgabe erstellen

Da Aufgaben normale Gramps-Objekte sind, können sie von derselben Benutzergruppe bearbeitet oder erstellt werden, die auch andere Objekte (wie Personen oder Ereignisse) bearbeiten oder erstellen darf.

Um eine Aufgabe zu erstellen, klicke auf der Seite mit der Aufgabenliste auf die Schaltfläche +. Gib mindestens einen Titel und optional eine Priorität, eine Beschreibung, Anhänge und Etiketten ein. Der Status ist beim Erstellen immer „Offen“.

## Die Aufgabenliste

Standardmäßig ist die Aufgabenliste nach Status sortiert – erledigte Aufgaben zuletzt – und innerhalb jedes Status nach Priorität, mit der höchsten zuerst. Das Sortiermenü in der Filterleiste sortiert außerdem nach Priorität, Titel oder letzter Änderung (neueste zuerst).

Klicke auf eine Aufgabe, um sie zu öffnen. Benutzer mit Bearbeitungsberechtigungen können auch auf das Statussymbol einer Aufgabe klicken, um ihren Status direkt in der Liste zu ändern, beispielsweise um sie als erledigt zu markieren.

Die Schaltfläche **Filter** über der Liste filtert die Aufgaben nach Titel, Status, Priorität oder Etikett, mit einem [GOQL](../goql/)-Ausdruck oder mit dem [erweiterten Filter](../lists/#advanced-filter). Wenn du mehrere Statuswerte oder Prioritäten auswählst, werden Aufgaben mit einem beliebigen dieser Werte angezeigt, beispielsweise alle offenen und blockierten Aufgaben.

## Eine Aufgabe bearbeiten

Die Aufgabenseite verfügt nicht über einen separaten „Bearbeitungsmodus“ wie andere Gramps-Objekte:

- Klicke auf den Titel, um ihn zu bearbeiten. Drücke die Eingabetaste, klicke auf ✓ oder klicke an eine andere Stelle, um zu speichern. Drücke Escape oder klicke auf ✕, um abzubrechen.
- Änderungen an Status und Priorität werden sofort angewendet.
- Um die Beschreibung oder die Anhänge zu bearbeiten, klicke auf die Bearbeitungsschaltfläche neben der Überschrift des Abschnitts. Die Beschreibung wird mit der Schaltfläche „Speichern“ darunter gespeichert; die Bearbeitung von Anhängen wird mit **Fertig** beendet.
- Mit der Schaltfläche zum Sperren legst du fest, ob die Aufgabe privat ist. Für die Beschreibung der Aufgabe gilt dieselbe Privatsphäre.

Benutzer ohne Bearbeitungsberechtigungen sehen Status und Priorität als Text, und Abschnitte ohne Inhalt werden ausgeblendet.

Unter dem Titel sehen Bearbeiter zwei weitere Schaltflächen: **Quelle bearbeiten** öffnet die Quelle, die die Aufgabe darstellt. Dort können die übrigen Notizen, Zitate und Attribute bearbeitet werden. **Löschen** löscht die Aufgabe nach einer Bestätigung und kehrt zur Aufgabenliste zurück. Die angezeigte Meldung enthält eine Schaltfläche zum Rückgängigmachen, mit der die Aufgabe wiederhergestellt werden kann.

## Aufgaben-Eigenschaften gesammelt ändern

Benutzer mit Bearbeitungsberechtigungen sehen in jeder Zeile der Aufgabenliste ein Kontrollkästchen. Wähle Aufgaben aus und verwende oberhalb der Liste **Priorität festlegen** oder **Status festlegen**, um alle ausgewählten Aufgaben gleichzeitig zu ändern.

## Aufgaben in Gramps Desktop

Wenn du Aufgaben über Gramps Web hinzufügst, werden sowohl die Quellen als auch die Notizen mit dem Etikett `ToDo` versehen. Dadurch werden die Aufgaben sowohl im Desktop-[To-do-Notizen-Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) als auch im [To-do-Bericht](https://gramps-project.org/wiki/index.php/Addon:ToDoReport) angezeigt.

Um eine Aufgabe in Gramps Desktop hinzuzufügen oder zu bearbeiten, beachte die folgenden Richtlinien

- Füge eine Quelle mit dem Etikett `ToDo` und dem Aufgabentitel als Titel hinzu
- Füge der Quelle optional eine Notiz mit dem Etikett `ToDo`, dem Typ „To Do“ und der Beschreibung als Text hinzu
- Füge ein Attribut „Status“ hinzu und setze es auf „Open“, „In Progress“, „Blocked“ oder „Done“
- Füge ein Attribut „Priority“ hinzu und setze es für niedrige Priorität auf 9, für mittlere auf 5 oder für hohe auf 1 (diese kontraintuitiven Werte stammen aus der iCalendar-Spezifikation)
