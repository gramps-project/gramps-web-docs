---
title: Die integrierte Aufgabenverwaltung verwenden
description: So planst, priorisierst und dokumentierst du deine genealogische Forschung mit der integrierten Aufgabenverwaltung von Gramps Web.
---

Gramps Web enthält ein integriertes Werkzeug zur Verwaltung genealogischer Aufgaben. Es soll Forschende dabei unterstützen, ihre Aufgaben zu planen und zu priorisieren, aber auch zu dokumentieren. Deshalb werden Aufgaben in der Gramps-Datenbank als Quellen dargestellt. Nach Abschluss einer Aufgabe können die zugehörigen Inhalte als Quelle dienen, die den Forschungsprozess dokumentiert.

## Grundlagen der Aufgaben

Aufgaben haben die folgenden Eigenschaften:

- Status. Dieser kann „Offen“, „In Bearbeitung“, „Blockiert“ oder „Erledigt“ sein
- Priorität. Diese kann „Niedrig“, „Mittel“ oder „Hoch“ sein
- Etiketten. Die Bezeichnungen sind normale Gramps-Etiketten der zugrunde liegenden Quelle. (Beachte, dass alle Aufgaben zusätzlich das Etikett `ToDo` haben, um sie als Aufgaben zu kennzeichnen. Dieses Etikett wird jedoch in der Aufgabenliste ausgeblendet, um eine Überfrachtung zu vermeiden.)
- Titel. Wird in der Aufgabenliste angezeigt
- Beschreibung. Ein Rich-Text-Feld, das zur Beschreibung der Problemstellung, aber auch zur Dokumentation des erzielten Fortschritts verwendet werden kann
- Medien. Alle Mediendateien, die an die Aufgabe angehängt sind

## Eine Aufgabe erstellen

Da Aufgaben normale Gramps-Objekte sind, können sie von derselben Benutzergruppe bearbeitet oder erstellt werden, die auch andere Objekte (wie Personen oder Ereignisse) bearbeiten oder erstellen darf.

Um eine Aufgabe zu erstellen, klicke auf der Seite mit der Aufgabenliste auf die Schaltfläche +. Gib mindestens einen Titel und optional eine Priorität, eine Beschreibung, Anhänge und Etiketten ein. Der Status ist beim Erstellen immer „Offen“.

## Die Aufgabenliste

Standardmäßig ist die Aufgabenliste nach Status sortiert – erledigte Aufgaben zuletzt – und innerhalb jedes Status nach Priorität, mit der höchsten zuerst. Das Sortiermenü in der Filterleiste sortiert außerdem nach Priorität, Titel oder letzter Änderung (neueste zuerst).

Klicke auf eine Aufgabe, um sie zu öffnen. Benutzer mit Bearbeitungsberechtigungen können auch auf das Statussymbol einer Aufgabe klicken, um ihren Status direkt in der Liste zu ändern, beispielsweise um sie als erledigt zu markieren.

Die Schaltfläche **Filter** über der Liste filtert die Aufgaben nach Titel, Status, Priorität oder Etikett, mit einem [GOQL](../goql/)-Ausdruck oder mit dem [erweiterten Filter](../lists/#advanced-filter). Wenn du mehrere Status oder Prioritäten auswählst, werden Aufgaben mit mindestens einem davon angezeigt, zum Beispiel alle offenen und blockierten Aufgaben.

### Board-Ansicht

Mit den Schaltflächen am Ende der Filterleiste kannst du zwischen der Liste und einem Board mit einer Spalte pro Status wechseln. Benutzer mit Bearbeitungsberechtigungen können eine Aufgabe in eine andere Spalte ziehen, um ihren Status zu ändern. Innerhalb einer Spalte werden Aufgaben immer zuerst nach Priorität und dann nach letzter Änderung sortiert. Um mehrere Aufgaben gleichzeitig zu ändern, verwende die Liste.

### Ausgeblendete erledigte Aufgaben

Erledigte Aufgaben werden 14 Tage nach ihrer letzten Änderung sowohl in der Liste als auch auf dem Board ausgeblendet. Die Schaltfläche **… ältere erledigte Aufgaben anzeigen** zeigt sie vorübergehend wieder an. Mit der Schaltfläche **Erledigte Aufgaben ausblenden** in der Filterleiste kannst du eine andere Anzahl von Tagen festlegen oder alle dauerhaft anzeigen.

Diese Einstellung und die Wahl zwischen Liste und Board werden in deinem Browser gespeichert, separat für jeden Stammbaum, und wirken sich nicht auf andere Benutzer aus.

## Eine Aufgabe bearbeiten

Die Aufgabenseite verfügt nicht wie andere Gramps-Objekte über einen separaten „Bearbeitungsmodus“:

- Klicke auf den Titel, um ihn zu bearbeiten. Drücke die Eingabetaste, klicke auf ✓ oder klicke an eine andere Stelle, um zu speichern; drücke Escape oder klicke auf ✕, um abzubrechen.
- Änderungen an Status und Priorität werden sofort übernommen.
- Um die Beschreibung oder die Anhänge zu bearbeiten, klicke auf die Bearbeitungsschaltfläche neben der Überschrift des Abschnitts. Die Beschreibung wird mit der Schaltfläche „Speichern“ darunter gespeichert; die Bearbeitung von Anhängen wird mit **Fertig** beendet.
- Mit der Sperrschaltfläche legst du fest, ob die Aufgabe privat ist. Für die Beschreibung der Aufgabe gilt derselbe Datenschutz.

Benutzer ohne Bearbeitungsberechtigungen sehen Status und Priorität als Text, und Abschnitte ohne Inhalt werden ausgeblendet.

Unterhalb des Titels sehen Bearbeiter zwei weitere Schaltflächen: **Quelle bearbeiten** öffnet die Quelle, die die Aufgabe darstellt. Dort können die anderen Notizen, Zitate und Attribute bearbeitet werden. **Löschen** löscht die Aufgabe nach einer Bestätigung und kehrt zur Aufgabenliste zurück; die angezeigte Meldung enthält eine Rückgängig-Schaltfläche, mit der die Aufgabe wiederhergestellt werden kann.

## Mehrere Aufgabeneigenschaften ändern

Benutzer mit Bearbeitungsberechtigungen sehen in jeder Zeile der Aufgabenliste ein Kontrollkästchen. Wähle Aufgaben aus und verwende oberhalb der Liste **Priorität festlegen** oder **Status festlegen**, um alle ausgewählten Aufgaben gleichzeitig zu ändern.

## Aufgaben in Gramps Desktop

Beim Hinzufügen von Aufgaben über Gramps Web werden sowohl die Quellen als auch die Notizen mit dem Etikett `ToDo` versehen. Dadurch werden die Aufgaben sowohl im Desktop-[To-Do-Notizen-Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) als auch im [To-Do-Bericht](https://gramps-project.org/wiki/index.php/Addon:ToDoReport) angezeigt.

Um eine Aufgabe in Gramps Desktop hinzuzufügen oder zu bearbeiten, befolge die folgenden Richtlinien:

- Füge eine Quelle mit dem Etikett `ToDo` und dem Aufgabentitel als Titel hinzu
- Füge der Quelle optional eine Notiz mit dem Etikett `ToDo`, dem Typ „To Do“ und der Beschreibung als Text hinzu
- Füge ein Attribut „Status“ hinzu und setze es auf „Offen“, „In Bearbeitung“, „Blockiert“ oder „Erledigt“
- Füge ein Attribut „Priorität“ hinzu und setze es für eine niedrige Priorität auf 9, für eine mittlere auf 5 oder für eine hohe auf 1 (diese kontraintuitiven Werte stammen aus der iCalendar-Spezifikation)
