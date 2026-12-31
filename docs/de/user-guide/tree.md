---
title: Familienbaum
description: 'So zeigst du die interaktiven Familienbaumdiagramme von Gramps Web an und navigierst darin: Vorfahrenbaum, Nachkommenbaum, Sanduhrdiagramm, Verwandtschaftsdiagramm, Fächerdiagramm und Lebensspannen.'
---

Die Seite „Familienbaum“ ist über die Seitenleiste erreichbar und zeigt interaktive Diagramme, die auf eine ausgewählte Person zentriert sind. Über Registerkarten oben auf der Seite sind sechs Diagrammtypen verfügbar.

## Auswählen der Ausgangsperson

Alle Diagramme beginnen mit der Person, die aktuell im Baum ausgewählt ist (in der Symbolleiste angezeigt). Die aktuell zentrierte Person wird mit einem Schlagschatten hervorgehoben. Verwende die Schaltfläche **Hauptperson**, um zu deiner Hauptperson zurückzuspringen, oder die Schaltfläche **Zurück**, um zur zuvor angezeigten Person zurückzukehren. Wenn du in einem beliebigen Diagramm auf die Karte einer Person klickst, wird das Diagramm auf diese Person zentriert.

Wenn keine Hauptperson festgelegt wurde, bietet die Seite eine Schaltfläche **Hauptperson festlegen**, über die du direkt nach einer Person suchen und sie auswählen kannst. Wenn der Baum noch keine Personen enthält, sehen Benutzer mit der Rolle Editor oder höher stattdessen eine Schaltfläche **Neue Person** – die erste in einem leeren Baum erstellte Person wird automatisch zu deiner Hauptperson, sodass das Diagramm sofort angezeigt wird.

## Diagrammtypen

### Vorfahrenbaum

Ein Stammbaumdiagramm, das die Vorfahren der ausgewählten Person zeigt. Die Eltern erscheinen links (oder abhängig vom Layout rechts), die Großeltern weiter außen und so weiter.

### Nachkommenbaum

Zeigt die Nachkommen der ausgewählten Person – Kinder, Enkelkinder und so weiter.

### Sanduhrdiagramm

Kombiniert die Vorfahren oberhalb und die Nachkommen unterhalb der ausgewählten Person in einer einzigen Ansicht.

### Verwandtschaftsdiagramm

Zeigt die ausgewählte Person mit ihren Verwandten in alle Richtungen bis zum unter **Maximaler Verwandtschaftsgrad** in den [Einstellungen](#diagrammeinstellungen) festgelegten Grad.

Um zu sehen, wie zwei Personen miteinander verwandt sind, wähle die zweite Person mit der Schaltfläche **Verbindung zu einer anderen Person** in der Symbolleiste aus. Das Diagramm zeigt dann nur die Personen auf den kürzesten Ketten familiärer Verbindungen zwischen den beiden, einschließlich Verbindungen durch Heirat. **Nur Blutsverwandte** beschränkt die Verbindungen auf Abstammung, sodass auch adoptive, Stief- und Pflegebeziehungen ausgelassen werden. Auf der Seite einer Person ist die Beziehung zu deiner Hauptperson ein Link zu diesem Diagramm. Für beides ist Gramps Web API 3.27 oder höher erforderlich.

Jedes Paar ist durch einen kleinen Familienknoten zwischen den beiden Partnern verbunden. Bewege den Mauszeiger darüber oder klicke bzw. tippe darauf, um die Details der Familie – etwa Heiratsdatum und -ort sowie die Kinder – anzuzeigen, ohne das Diagramm zu verlassen. Die Schaltfläche **Öffnen** in der Vorschau führt zur Seite der Familie. Der Knoten eines nicht verheirateten Paares hat eine gestrichelte Umrandung.

:::note
Dieselbe Person kann im Diagramm mehr als einmal erscheinen – zum Beispiel, wenn jemand mehrfach verheiratet war und in mehreren Familieneinheiten erscheint. Das ist beabsichtigt und kein Fehler.
:::

### Fächerdiagramm

Ein kreisförmiges Stammbaumdiagramm. Die Vorfahren strahlen von der ausgewählten Person in der Mitte nach außen.

Um auch den Partner und die Kinder der Person zu sehen, setze **Typ des Fächerdiagramms** in den [Einstellungen](#diagrammeinstellungen) auf **2-Wege-Fächerdiagramm**. Wenn die Person mehrere Familien oder mehr Kinder hat, als hineinpassen, öffnet eine Registerkarte neben dem Partner oder den Kindern ein Menü zur Auswahl.

Die Schaltfläche **Farbe** in der Symbolleiste färbt die Segmente nach einer Eigenschaft jeder Person: der Anzahl der Ereignisse oder Notizen, dem Geburtsjahr, dem Todesjahr, dem Alter, dem Nachnamen, der Religion oder der Vorfahrenhäufigkeit (wie oft eine Person im Diagramm erscheint). Für die Färbung nach Nachnamen wird der Nachname des Geburtsnamens oder, falls kein Geburtsname vorhanden ist, der Nachname des Hauptnamens verwendet. Um die Färbung zu entfernen, entferne das Chip-Element, das die ausgewählte Farbe anzeigt.

### Lebensspannen

Zeigt das Leben der ausgewählten Person, ihrer Vorfahren und ihrer Kinder als Balken auf einer gemeinsamen Zeitachse, sodass du sehen kannst, wer zur selben Zeit lebte.

- Ein Balken wird an Stellen ausgeblendet, an denen ein Datum unsicher ist oder fehlt, und `~` kennzeichnet ein aus einem solchen Datum berechnetes Alter.
- Jemand, der vor mehr als 100 Jahren geboren wurde, wird auch dann als verstorben betrachtet, wenn kein Tod erfasst ist.
- Mit dem Scrollrad blätterst du durch die Personen. Um die Zeitachse zu vergrößern, halte beim Scrollen die Strg-Taste (oder Cmd) gedrückt oder verwende die Zoom-Schaltflächen.

## Zu Verwandten wechseln und Zweige erweitern

Im Vorfahrenbaum und im Fächerdiagramm hat die ausgewählte Person eine Chevron-Schaltfläche, die ein Menü mit ihren Kindern öffnet. Im Nachkommenbaum öffnet sie stattdessen ein Menü mit ihren Eltern. Wenn du eine Person aus dem Menü auswählst, wird das Diagramm auf sie zentriert.

Im Vorfahrenbaum, Nachkommenbaum und Sanduhrdiagramm haben Personen am Rand des Diagramms, deren Eltern oder Kinder nicht angezeigt werden, auf der Seite, auf der ihr Zweig fortgesetzt wird, ein Chevron. Wenn du darauf klickst, wird dieser Zweig um eine weitere Generation erweitert, während die ausgewählte Person unverändert bleibt. So kannst du beispielsweise alle Großeltern betrachten und dann nur einer Linie weiter zurück folgen. Erweiterte Zweige werden zurückgesetzt, wenn du eine andere Person auswählst oder zu einem anderen Diagramm wechselst.

## Navigationssteuerung

Alle Diagrammtypen haben eine Symbolleiste mit den folgenden Schaltflächen:

- **Hauptperson** – zu deiner Hauptperson zurückspringen
- **Zurück** – zur zuvor zentrierten Person zurückkehren
- **Personendetails** – die vollständige Profilseite der aktuell zentrierten Person öffnen
- **Einstellungen** – einen Dialog öffnen, um diagramspezifische Anzeigeoptionen anzupassen (siehe unten)

Alle Diagramme unterstützen **Schwenken** (klicken und ziehen) und, außer bei [Lebensspannen](#lebensspannen), **Zoomen** mit dem Scrollrad oder durch Auf- und Zuziehen.

## Diagrammeinstellungen

Der Dialog **Einstellungen** (Zahnradsymbol in der Symbolleiste) ermöglicht dir, je nach Diagrammtyp die folgenden Optionen anzupassen:

- **Maximale Vorfahrengenerationen** – wie viele Generationen von Vorfahren angezeigt werden
- **Maximale Nachkommengenerationen** – wie viele Generationen von Nachkommen angezeigt werden
- **Maximaler Verwandtschaftsgrad** – für das Verwandtschaftsdiagramm, wie viele familiäre Verbindungen von der ausgewählten Person entfernt Personen angezeigt werden. Hohe Werte können dazu führen, dass das Diagramm in großen Bäumen langsam geladen wird.
- **Maximale Anzahl angezeigter Bilder** – begrenzt die zur Leistungsverbesserung im Diagramm angezeigten Profilfotos
- **Namensanzeigeformat** – legt fest, wie Namen auf Personenkarten angezeigt werden

Klicke auf **Zurücksetzen**, um die Standardwerte wiederherzustellen, oder auf **Schließen**, um deine Änderungen anzuwenden.

Die Einstellungen für Diagramme werden im lokalen Speicher des Browsers gespeichert und bleiben daher auf demselben Gerät sitzungsübergreifend erhalten.

## Standarddiagrammtyp

Der Diagrammtyp, der beim ersten Öffnen der Seite „Familienbaum“ angezeigt wird, kann in den [Benutzereinstellungen](../settings/) konfiguriert werden. Er wird in deinem Browser gespeichert, sodass du ihn auf anderen Geräten erneut auswählen musst.

## Bearbeiten des Baums

Benutzer mit der Rolle Editor oder höher können Personen direkt im Vorfahrenbaum, Nachkommenbaum, Sanduhrdiagramm und Verwandtschaftsdiagramm hinzufügen und verknüpfen. Einzelheiten findest du unter [Familienbaum bearbeiten](../tree-edit/).
