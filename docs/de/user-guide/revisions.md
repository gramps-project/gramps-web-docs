---
title: Revisionsverlauf
description: So zeigst du den Verlauf aller Änderungen an deinem Stammbaum in Gramps Web an und machst sie rückgängig.
---

Die Ansicht des Revisionsverlaufs zeigt alle Bearbeitungen, die am Stammbaum vorgenommen wurden.

Die Listenansicht zeigt die Bearbeitungen gruppiert nach „Transaktionen“. Eine Transaktion ist eine Gruppe aus einer oder mehreren Hinzufügungen, Löschungen oder Änderungen an Gramps-Objekten. Wenn du beispielsweise eine neue Familie mit zwei bereits vorhandenen Personen als Vater und Mutter hinzufügst, wird eine Transaktion mit einem hinzugefügten Familienobjekt und zwei geänderten Personenobjekten erzeugt (weil diese den Link zum neuen Familienobjekt enthalten).

Die Liste kann nach Datum und Benutzer gefiltert werden. Der Benutzerfilter wird erst angezeigt, sobald mindestens zwei Benutzer Änderungen vorgenommen haben, und erfordert Gramps Web API 3.27 oder höher.

Wenn du auf eine Transaktion klickst, wird die Detailansicht der Transaktion geöffnet. Sie enthält die Liste der einzelnen Hinzufügungen, Löschungen und Aktualisierungen nach Gramps-Objekt.

Wenn du eine einzelne Änderung auswählst, werden die geänderten Felder angezeigt. **JSON** darunter zeigt die unformatierte JSON-Darstellung des Objekts, wobei Hinzufügungen und Löschungen grün bzw. rot hervorgehoben sind. Eine Schaltfläche über den Änderungen führt dich direkt zur eigenen Seite des Objekts.

## Revisionen eines einzelnen Objekts

Um den Verlauf einer bestimmten Person, Familie, eines Ereignisses oder eines anderen Objekts anzuzeigen, öffne dessen Seite und wechsle zum Tab **Revisionen**. Dort werden alle an diesem Objekt vorgenommenen Änderungen angezeigt, beginnend mit der neuesten Änderung, einschließlich der Art der Änderung (hinzugefügt, aktualisiert oder gelöscht), des Benutzers, der sie vorgenommen hat, und des Zeitpunkts. Wenn du auf einen Eintrag klickst, wird die zugehörige Transaktion geöffnet. Dort kannst du den Unterschied prüfen oder die Änderung rückgängig machen.

Klicke auf **Mehr anzeigen**, um ältere Einträge zu laden. Bei Objekten mit einem sehr langen Verlauf werden nur die neuesten Revisionen angezeigt. Bei Objekten, die zuletzt geändert wurden, bevor der Revisionsverlauf aufgezeichnet wurde, zeigt der Tab nur den Zeitpunkt der letzten Änderung an.

:::note
Der Tab „Revisionen“ ist für Mitglieder und höhere Rollen sichtbar und erfordert Gramps Web API Version 3.22 oder höher.
:::

## Eine Revision rückgängig machen

Auf der Detailseite der Transaktion kannst du mit der Schaltfläche **Rückgängig** die Transaktion rückgängig machen. Wenn du darauf klickst, wird geprüft, ob die Rückgängigmachung ohne Konflikte durchgeführt werden kann.

**Konfliktfreies Rückgängigmachen** – Wenn keines der von der Transaktion betroffenen Objekte seitdem geändert wurde, kann die Rückgängigmachung ohne Risiko durchgeführt werden. Ein Bestätigungsdialog wird angezeigt. Wenn du auf **Rückgängig** klickst, wird die Transaktion rückgängig gemacht.

**Erzwingen erforderlich** – Wenn ein oder mehrere betroffene Objekte durch eine spätere Transaktion geändert wurden, ist ein konfliktfreies Rückgängigmachen nicht möglich. Der Dialog weist darauf hin, dass das Erzwingen der Rückgängigmachung zu Dateninkonsistenzen führen kann, da spätere Änderungen, die von den betreffenden Objekten abhängen, unverändert beibehalten werden, obwohl die zugrunde liegenden Objekte zurückgesetzt werden. Du kannst dann entweder abbrechen oder auf **Rückgängigmachen erzwingen** klicken, um trotzdem fortzufahren.

In beiden Fällen wird die Rückgängigmachung als Hintergrundaufgabe ausgeführt und ein Fortschrittsindikator angezeigt.
