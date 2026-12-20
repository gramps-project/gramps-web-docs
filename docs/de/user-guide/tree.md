---
title: Familienstammbaum
description: 'So zeigst du die interaktiven Familienstammbaumdiagramme von Gramps Web an und navigierst darin: Vorfahrentafel, Nachfahrentafel, Sanduhrdiagramm, Verwandtschaftsdiagramm, Fächerdiagramm und Lebensspannen.'
---

Die Seite „Familienstammbaum“ ist über die Seitenleiste erreichbar und zeigt interaktive Diagramme an, die auf eine ausgewählte Person zentriert sind. Über Registerkarten am oberen Rand stehen sechs Diagrammtypen zur Verfügung.

## Auswahl der Startperson

Alle Diagramme beginnen mit der Person, die aktuell im Stammbaum ausgewählt ist (in der Symbolleiste angezeigt). Die aktuell zentrierte Person wird durch einen Schatten hervorgehoben. Mit der Schaltfläche **Hauptperson** springst du zu deiner Hauptperson zurück, mit der Schaltfläche **Zurück** kehrst du zur zuvor angezeigten Person zurück. Wenn du die Karte einer Person in einem beliebigen Diagramm anklickst, wird das Diagramm auf diese Person zentriert.

Wenn keine Hauptperson festgelegt wurde, bietet die Seite eine Schaltfläche **Hauptperson festlegen**, über die du direkt nach einer Person suchen und sie auswählen kannst. Wenn der Stammbaum noch keine Personen enthält, sehen Benutzer mit der Rolle „Editor“ oder höher stattdessen eine Schaltfläche **Neue Person**. Die erste in einem leeren Stammbaum erstellte Person wird automatisch zu deiner Hauptperson, sodass das Diagramm sofort angezeigt wird.

## Diagrammtypen

### Vorfahrentafel

Eine Ahnentafel, die die Vorfahren der ausgewählten Person anzeigt. Die Eltern erscheinen links (oder je nach Anordnung rechts), die Großeltern weiter außen und so weiter.

### Nachfahrentafel

Zeigt die Nachkommen der ausgewählten Person an – Kinder, Enkelkinder und so weiter.

### Sanduhrdiagramm

Kombiniert die Vorfahren oberhalb und die Nachkommen unterhalb der ausgewählten Person in einer einzigen Ansicht.

### Verwandtschaftsdiagramm

Zeigt die ausgewählte Person mit ihren Verwandten in alle Richtungen bis zum in den [Einstellungen](#diagrammeinstellungen) festgelegten **Maximalen Verwandtschaftsgrad** an.

Um zu sehen, wie zwei Personen miteinander verwandt sind, wählst du die zweite Person mit der Schaltfläche **Verbindung zu einer anderen Person** in der Symbolleiste aus. Das Diagramm zeigt dann nur die Personen auf den kürzesten Ketten familiärer Verbindungen zwischen den beiden an, einschließlich Verbindungen durch Heirat. **Nur Blutsverwandte** beschränkt die Verbindungen auf solche durch Geburt, sodass auch Adoptiv-, Stief- und Pflegebeziehungen ausgeschlossen werden. Auf der Seite einer Person ist die Verwandtschaft zu deiner Hauptperson ein Link zu diesem Diagramm. Für beide Funktionen ist Gramps Web API 3.27 oder höher erforderlich.

Jedes Paar ist durch einen kleinen Familienknoten zwischen den beiden Partnern verbunden. Bewege den Mauszeiger darüber oder klicke bzw. tippe darauf, um die Familiendetails – etwa Heiratsdatum und -ort sowie die Kinder – anzuzeigen, ohne das Diagramm zu verlassen. Die Schaltfläche **Öffnen** in der Vorschau führt zur Familienseite. Der Knoten eines nicht verheirateten Paares hat eine gestrichelte Umrandung.

:::note
Dieselbe Person kann im Diagramm mehr als einmal erscheinen – beispielsweise wenn jemand mehrfach verheiratet war und in mehreren Familieneinheiten vorkommt. Das ist beabsichtigt und kein Fehler.
:::

### Fächerdiagramm

Eine kreisförmige Ahnentafel. Die Vorfahren strahlen von der ausgewählten Person in der Mitte nach außen.

Um auch den Partner und die Kinder der Person anzuzeigen, legst du in den [Einstellungen](#diagrammeinstellungen) den **Typ des Fächerdiagramms** auf **2-Wege-Fächerdiagramm** fest. Wenn die Person mehrere Familien hat oder mehr Kinder, als hineinpassen, öffnet eine Registerkarte neben dem Partner oder den Kindern ein Menü zur Auswahl.

Die Schaltfläche **Farbe** in der Symbolleiste färbt die Segmente nach einer Eigenschaft der jeweiligen Person: Anzahl der Ereignisse oder Notizen, Geburtsjahr, Sterbejahr, Alter, Nachname, Religion oder Vorfahrenhäufigkeit (wie oft eine Person im Diagramm erscheint). Beim Färben nach Nachnamen wird der Nachname des Geburtsnamens oder, falls kein Geburtsname vorhanden ist, der Nachname des primären Namens verwendet. Um die Färbung zu entfernen, lösche das Chip-Element, das die ausgewählte Farbe anzeigt.

### Lebensspannen

Zeigt das Leben der ausgewählten Person, ihrer Vorfahren und ihrer Kinder als Balken auf einer gemeinsamen Zeitachse an, sodass du sehen kannst, wer zur selben Zeit lebte.

- Ein Balken wird an Stellen ausgeblendet, an denen ein Datum unsicher ist oder fehlt, und `~` kennzeichnet ein aus einem solchen Datum berechnetes Alter.
- Wer vor mehr als 100 Jahren geboren wurde, gilt als tot, auch wenn kein Tod verzeichnet ist.
- Mit dem Scrollrad blätterst du durch die Personen. Um die Zeitachse zu vergrößern oder zu verkleinern, halte beim Scrollen die Strg-Taste (oder Cmd) gedrückt oder verwende die Zoom-Schaltflächen.

## Wechseln zu Verwandten und Erweitern von Zweigen

In der Vorfahrentafel und im Fächerdiagramm verfügt die ausgewählte Person über eine Chevron-Schaltfläche, die ein Menü mit ihren Kindern öffnet. In der Nachfahrentafel öffnet sie stattdessen ein Menü mit den Eltern. Wenn du eine Person aus dem Menü auswählst, wird das Diagramm auf sie zentriert.

In der Vorfahrentafel, der Nachfahrentafel und dem Sanduhrdiagramm haben Personen am Rand des Diagramms, deren Eltern oder Kinder nicht angezeigt werden, auf der Seite, auf der ihr Zweig fortgesetzt wird, einen Chevron. Wenn du darauf klickst, wird diesem Zweig eine weitere Generation hinzugefügt, während die ausgewählte Person dieselbe bleibt. So kannst du beispielsweise alle Großeltern anzeigen und anschließend nur eine Linie weiter zurückverfolgen. Erweiterte Zweige werden zurückgesetzt, wenn du eine andere Person auswählst oder zu einem anderen Diagramm wechselst.

## Navigationssteuerung

Alle Diagrammtypen verfügen über eine Symbolleiste mit den folgenden Schaltflächen:

- **Hauptperson** – zu deiner Hauptperson zurückspringen
- **Zurück** – zur zuvor zentrierten Person zurückkehren
- **Personendetails** – die vollständige Profilseite der aktuell zentrierten Person öffnen
- **Einstellungen** – einen Dialog zum Anpassen diagrammspezifischer Anzeigeoptionen öffnen (siehe unten)

Alle Diagramme unterstützen **Verschieben** (Klicken und Ziehen) sowie, außer bei [Lebensspannen](#lebensspannen), das **Zoomen** mit dem Scrollrad oder durch Auf- und Zuziehen.

## Diagrammeinstellungen

Im Dialog **Einstellungen** (Zahnradsymbol in der Symbolleiste) kannst du je nach Diagrammtyp die folgenden Optionen anpassen:

- **Maximale Vorfahrengenerationen** – wie viele Generationen von Vorfahren angezeigt werden
- **Maximale Nachfahrengenerationen** – wie viele Generationen von Nachkommen angezeigt werden
- **Maximaler Verwandtschaftsgrad** – im Verwandtschaftsdiagramm, wie viele Familienverbindungen von der ausgewählten Person entfernt Personen angezeigt werden. Hohe Werte können dazu führen, dass das Diagramm bei großen Stammbäumen langsam geladen wird.
- **Maximale Anzahl angezeigter Bilder** – begrenzt die zur Leistungsverbesserung im Diagramm angezeigten Profilfotos
- **Namensanzeigeformat** – steuert, wie Namen auf Personenkarten angezeigt werden

Klicke auf **Zurücksetzen**, um die Standardwerte wiederherzustellen, oder auf **Schließen**, um deine Änderungen anzuwenden.

Die Einstellungen für Diagramme werden im lokalen Speicher des Browsers gespeichert und bleiben daher auf demselben Gerät sitzungsübergreifend erhalten.

## Standarddiagrammtyp

Der Diagrammtyp, der beim ersten Öffnen der Seite „Familienstammbaum“ angezeigt wird, kann in den [Benutzereinstellungen](../settings/) konfiguriert werden. Deine gewählte Standardeinstellung gilt auf all deinen Geräten.

## Bearbeiten des Stammbaums

Benutzer mit der Rolle „Editor“ oder höher können Personen direkt aus der Vorfahrentafel hinzufügen und verknüpfen. Weitere Informationen findest du unter [Bearbeiten des Familienstammbaums](../tree-edit/).
