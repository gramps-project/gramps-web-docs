---
title: Listen
description: So sortierst, filterst, löschst, etikettierst und führst du Objekte in den Listenansichten von Gramps Web zusammen, einschließlich erweiterter und gespeicherter Filter.
---

Jeder Objekttyp in Gramps Web verfügt über eine Listenansicht: Personen, Familien, Ereignisse, Orte, Quellen, Zitate, Repositorien, Notizen und Medien. Sie funktionieren alle auf dieselbe Weise und bieten dieselben Werkzeuge zum Sortieren, Filtern und gemeinsamen Bearbeiten.

## Sortieren und Seitenwechsel

Klicke auf eine Spaltenüberschrift, um nach dieser Spalte zu sortieren; klicke erneut darauf, um die Reihenfolge umzukehren. Die Sortierung wird vom Server durchgeführt und gilt daher für die gesamte Liste, nicht nur für die angezeigte Seite.

Lange Listen werden in Seiten aufgeteilt. Verwende die Seitenwechsel-Steuerelemente am unteren Rand, um zwischen ihnen zu wechseln.

Auf schmalen Bildschirmen wechselt die Tabelle automatisch zu einem kompakten Layout, sodass Listenansichten auch auf einem Smartphone nutzbar bleiben.

## Spalten auswählen

Klicke auf das Zahnradsymbol am rechten Ende der Symbolleiste über der Liste, um den Dialog **Spalten** zu öffnen. Aktiviere oder deaktiviere eine Spalte, um sie ein- oder auszublenden. **Zurücksetzen** stellt die Standardauswahl für diese Liste wieder her.

Mindestens eine Spalte muss sichtbar bleiben, daher kann die letzte verbleibende Spalte nicht deaktiviert werden.

Neben den Standards palten bietet jede Liste eine Spalte **Etiketten** und für Benutzer, die private Datensätze anzeigen können, eine Spalte **Datenschutz**, die für jedes private Objekt ein Schloss anzeigt. Wenn du die Spaltenauswahl einer Liste zuvor geändert hast, werden neue Spalten wie **Etiketten** nicht automatisch hinzugefügt; aktiviere sie im Dialog.

Deine Spaltenauswahl wird pro Objekttyp und Familienstammbaum gespeichert. Sie wird in deinem Browser gespeichert und ist daher für andere Benutzer nicht sichtbar – sie wird aber auch nicht in einen anderen Browser oder auf ein anderes Gerät übernommen.

## Filtern

Klicke auf die Schaltfläche **Filter**, um das Filterfenster zu öffnen. Es bietet drei kombinierbare Filtermöglichkeiten:

- **Vorgefertigte Filter** in aufklappbaren Abschnitten, die vom Objekttyp abhängen. Für Personen kannst du beispielsweise nach Name, Geburtsjahr, Sterbejahr, verschiedenen Personeneigenschaften, der Anzahl der Verknüpfungen, Etiketten und danach filtern, ob ein Objekt privat oder öffentlich ist. Familien können nach dem Namen des Vaters, der Mutter oder eines Kindes gefiltert werden, Quellen nach dem Autor und Orte sowie Repositorien nach ihrem Typ.
- **Erweiterter Filter** – ein Bedingungsgenerator für Filter, die mit den vorgefertigten Filtern nicht ausgedrückt werden können, beschrieben [weiter unten](#advanced-filter).
- **GOQL** – ein Textfeld für einen Ausdruck in der [Gramps Object Query Language](../goql/) mit Syntaxhervorhebung. Gib den Ausdruck ein und drücke die Eingabetaste oder klicke auf **Anwenden**. Wenn der Ausdruck ungültig ist, wird das Feld als fehlerhaft markiert. Ein Ausdruck wird zusätzlich zu den anderen Filtern angewendet.

Aktive Filter werden als Chips in einer Zeile unter der Symbolleiste angezeigt. Entferne einen einzelnen Filter, indem du auf die Löschen-Schaltfläche des Chips klickst, oder verwende **Alle Filter löschen**, um alle Filter gleichzeitig zu entfernen.

### Erweiterter Filter

Klicke unten im Filterfenster auf **Erweiterter Filter**, um den Bedingungsgenerator zu öffnen. Seine Bedingungen sind die aus Gramps Desktop bekannten Filterregeln, etwa „Personen mit dem &lt;Namen&gt;“ oder „Vorfahren von &lt;Person&gt;“.

- Klicke auf **Bedingung hinzufügen**, um eine Regel auszuwählen. Die Regeln sind in Kategorien gruppiert und können nach Name oder Beschreibung durchsucht werden.
- Fülle die Parameter der Regel aus. Für jeden Parameter gibt es ein passendes Eingabefeld, zum Beispiel ein Datumsfeld, eine Etikettenauswahl oder eine Objektauswahl für eine Person oder einen Ort.
- Wähle aus, wie die Bedingungen einer Gruppe kombiniert werden: **Alle Bedingungen**, **Beliebige Bedingung** oder – über das Menü daneben – **Genau eine Bedingung**.
- Klicke auf **Gruppe hinzufügen**, um innerhalb einer anderen Gruppe eine Gruppe von Bedingungen mit einer eigenen Kombinationsmethode hinzuzufügen.
- Wähle bei einer Bedingung oder Gruppe **Nicht**, um sie umzukehren.

Klicke auf **Anwenden**, um die Liste zu filtern.

Die vorgefertigten Filter und der GOQL-Ausdruck, die beim Öffnen des Generators aktiv sind, werden dort als Bedingungen angezeigt. Ein GOQL-Ausdruck kann auch als eigene Bedingung hinzugefügt werden, etwa um mehrere Ausdrücke mit **Beliebige Bedingung** zu kombinieren. Wenn der von dir erstellte Filter mit den vorgefertigten Filtern ausgedrückt werden kann, wird er nach dem Anwenden zusammen mit diesen angezeigt. Andernfalls wird er als einzelner Chip **Erweiterter Filter** angezeigt, und das Filterfenster bietet eine Schaltfläche **Bearbeiten**, um den Generator erneut zu öffnen.

:::note
Regeln, die sich auf in Gramps Desktop gespeicherte benutzerdefinierte Filter beziehen, sind im Generator nicht verfügbar. Ab Gramps Web API 3.24 werden die Regeln in deiner Sprache angezeigt.
:::

#### Gespeicherte Filter

Um einen von dir erstellten Filter wiederzuverwenden, klicke im Bedingungsgenerator auf **Speichern** und gib ihm einen Namen. Das Speichern unter einem vorhandenen Namen ersetzt diesen Filter. **Gespeicherte Filter** im Generator listet die gespeicherten Filter für den aktuellen Objekttyp auf; wenn du einen auswählst, wird er in den Generator geladen, wo du ihn ändern kannst, bevor du auf **Anwenden** klickst.

Gespeicherte Filter werden in deinem Browser pro Familienstammbaum und Objekttyp gespeichert und sind daher für andere Benutzer oder auf deinen anderen Geräten nicht verfügbar.

Ein gespeicherter Filter kann nicht mehr funktionieren, wenn sich der Stammbaum ändert, beispielsweise wenn er sich auf eine Person bezieht, die inzwischen gelöscht wurde (die Objektauswahl zeigt dann „Nicht gefunden“ an). Ein solcher Filter kann erst angewendet oder gespeichert werden, wenn die Bedingung korrigiert wurde.

## Objekte auswählen und gemeinsam bearbeiten

Benutzer mit Bearbeitungsrechten sehen neben der Filterschaltfläche eine Schaltfläche **Auswählen**. Klicke darauf, um den Auswahlmodus zu aktivieren, der jeder Zeile ein Kontrollkästchen hinzufügt.

Aktiviere die gewünschten Objekte. Daraufhin wird eine Symbolleiste mit der Anzahl der ausgewählten Objekte sowie einem Dropdown-Menü **Aktion** und einer Schaltfläche **Anwenden** angezeigt.

Das Kontrollkästchen in der Tabellenüberschrift wählt alle Objekte auf der aktuellen Seite aus. Wenn weitere Objekte den aktuellen Filtern entsprechen, bietet die Symbolleiste anschließend **Alle auswählen (N)** an, wodurch alle N passenden Objekte auf allen Seiten ausgewählt werden. Das Deaktivieren einer Zeile, das Wechseln der Seite, das Ändern der Filter oder das Verlassen des Auswahlmodus beendet diese Auswahl.

### Löschen

Wähle ein oder mehrere Objekte aus, wähle **Löschen** und klicke auf **Anwenden**. Ein Bestätigungsdialog fordert dich zur Bestätigung auf und weist darauf hin, dass die Aktion nicht rückgängig gemacht werden kann.

Das Löschen von mehr als zehn Objekten wird als Hintergrundaufgabe ausgeführt. Der Fortschritt wird neben der Schaltfläche **Anwenden** und in den [Benachrichtigungen](../notifications/) angezeigt. Nach Abschluss wird die Liste neu geladen.

:::tip
Löschvorgänge werden wie jede andere Änderung in der [Änderungshistorie](../revisions/) aufgezeichnet, sodass ein versehentliches Massenlöschen durch Rückgängigmachen der entsprechenden Transaktion rückgängig gemacht werden kann.
:::

### Etiketten und Datenschutz

Die Aktionen **Etikett hinzufügen**, **Etikett entfernen** und **Datenschutz** ändern alle ausgewählten Objekte gleichzeitig (erfordert Gramps Web API 3.26 oder neuer):

- **Etikett hinzufügen** fügt ein vorhandenes Etikett oder ein neues Etikett hinzu, das du im Dialog erstellst.
- **Etikett entfernen** entfernt ein Etikett von den ausgewählten Objekten, die es haben.
- **Datenschutz** markiert die ausgewählten Objekte als privat oder öffentlich. Dies ändert nur die Objekte selbst, nicht deren Bestandteile oder die Datensätze, auf die sie verweisen – siehe [Private Datensätze](../privacy/).

Wie beim Löschen wird die Bearbeitung von mehr als zehn Objekten als Hintergrundaufgabe ausgeführt. Die Änderungen werden als eine Transaktion in der [Änderungshistorie](../revisions/) aufgezeichnet und können daher gemeinsam rückgängig gemacht werden.

### Zusammenführen

Wähle **genau zwei** Objekte aus, wähle **Zusammenführen** und klicke auf **Anwenden**. Ein Dialog fragt, welches der beiden Objekte die primären Daten für das zusammengeführte Objekt bereitstellen soll; klicke auf das Objekt, das du als primär beibehalten möchtest. Die Daten des anderen Objekts werden darin zusammengeführt und Verweise aktualisiert.

Das Zusammenführen ist für Personen, Familien, Ereignisse, Orte, Quellen und Zitate verfügbar. Für Repositorien, Notizen und Medienobjekte ist es nicht verfügbar.

In der Medienansicht funktioniert die Auswahl sowohl in der Galerie- als auch in der Listenansicht: Im Auswahlmodus kannst du durch Klicken auf eine Kachel oder Zeile die Auswahl umschalten. Medienobjekte können nicht zusammengeführt werden.

Wenn du eine Aktion ohne gültige Auswahl auswählst – beispielsweise das Zusammenführen mit nur einem ausgewählten Objekt –, erklärt ein Dialog, was erforderlich ist.
