---
title: Familienstammbaum
description: 'So kannst du die interaktiven Familienstammbaum-Diagramme von Gramps Web anzeigen und navigieren: Vorfahrenbaum, Nachkommenbaum, Sanduhrdiagramm, Verwandtschaftsdiagramm und Fächerdiagramm.'
---

Die Seite „Familienstammbaum“ ist über die Seitenleiste erreichbar und zeigt interaktive Diagramme, die auf eine ausgewählte Person zentriert sind. Über die Registerkarten oben auf der Seite stehen fünf Diagrammtypen zur Verfügung.

## Auswählen der Ausgangsperson

Alle Diagramme beginnen mit der Person, die aktuell im Stammbaum ausgewählt ist (in der Werkzeugleiste angezeigt). Die aktuell zentrierte Person wird mit einem Schlagschatten hervorgehoben. Verwende die Schaltfläche **Hauptperson**, um zu deiner Hauptperson zurückzuspringen, oder die Schaltfläche **Zurück**, um zur zuvor angezeigten Person zurückzukehren. Wenn du in einem beliebigen Diagramm auf die Karte einer Person klickst, wird das Diagramm auf diese Person neu zentriert.

Wenn keine Hauptperson festgelegt wurde, bietet die Seite eine Schaltfläche **Hauptperson festlegen**, über die du direkt nach einer Person suchen und sie auswählen kannst. Wenn der Stammbaum noch keine Personen enthält, sehen Benutzer mit der Rolle „Editor“ oder einer höheren Rolle stattdessen eine Schaltfläche **Neue Person**. Die erste in einem leeren Stammbaum erstellte Person wird automatisch zu deiner Hauptperson, sodass das Diagramm sofort angezeigt wird.

## Diagrammtypen

### Vorfahrenbaum

Ein Stammbaumdiagramm, das die Vorfahren der ausgewählten Person anzeigt. Die Eltern erscheinen links (oder je nach Layout rechts), die Großeltern weiter außen und so weiter.

### Nachkommenbaum

Zeigt die Nachkommen der ausgewählten Person – Kinder, Enkelkinder und so weiter.

### Sanduhrdiagramm

Kombiniert die Vorfahren oberhalb und die Nachkommen unterhalb der ausgewählten Person in einer einzigen Ansicht.

### Verwandtschaftsdiagramm

Zeigt den Verwandtschaftspfad zwischen zwei Personen. Die ausgewählte Person ist ein Endpunkt. Klicke im Diagramm auf eine andere Person, um den zweiten Endpunkt festzulegen und den kürzesten Verwandtschaftspfad zwischen ihnen anzuzeigen.

Jedes Paar ist durch einen kleinen Familienknoten zwischen den beiden Partnern verbunden. Bewege den Mauszeiger darüber oder klicke bzw. tippe darauf, um die Details der Familie – etwa Heiratsdatum und -ort sowie die Kinder – anzuzeigen, ohne das Diagramm zu verlassen. Die Schaltfläche **Öffnen** in der Vorschau führt zur Seite der Familie. Der Knoten eines nicht verheirateten Paares hat eine gestrichelte Umrandung.

:::note
Dieselbe Person kann im Diagramm mehr als einmal erscheinen – zum Beispiel, wenn jemand mehrfach verheiratet war und entlang des Pfads in mehreren Familieneinheiten erscheint. Dies ist beabsichtigt und kein Fehler.
:::

### Fächerdiagramm

Ein kreisförmiges Stammbaumdiagramm. Die Vorfahren gehen von der ausgewählten Person in der Mitte strahlenförmig nach außen.

Die Schaltfläche **Farbe** in der Werkzeugleiste färbt die Segmente nach einer Eigenschaft jeder Person: der Anzahl der Ereignisse oder Notizen, dem Geburtsjahr, dem Todesjahr, dem Alter, dem Nachnamen, der Religion oder der Vorfahrenhäufigkeit (wie oft eine Person im Diagramm erscheint). Beim Einfärben nach Nachnamen wird der Nachname des Geburtsnamens verwendet oder, wenn kein Geburtsname vorhanden ist, der Nachname des primären Namens. Um die Einfärbung zu entfernen, lösche das Etikett, das die ausgewählte Farbe anzeigt.

## Zu Verwandten wechseln und Zweige erweitern

Im Vorfahrenbaum und im Fächerdiagramm verfügt die ausgewählte Person über eine Chevron-Schaltfläche, die ein Menü mit ihren Kindern öffnet. Im Nachkommenbaum öffnet sie stattdessen ein Menü mit den Eltern. Wenn du eine Person aus dem Menü auswählst, wird das Diagramm auf diese Person zentriert.

Im Vorfahrenbaum, Nachkommenbaum und Sanduhrdiagramm haben Personen am Rand des Diagramms, deren Eltern oder Kinder nicht angezeigt werden, auf der Seite, auf der ihr Zweig weiterläuft, ein Chevron. Wenn du darauf klickst, wird diesem Zweig eine weitere Generation hinzugefügt, während die ausgewählte Person unverändert bleibt. So kannst du beispielsweise alle Großeltern anzeigen und anschließend nur eine Linie weiter zurückverfolgen. Erweiterte Zweige werden zurückgesetzt, wenn du eine andere Person auswählst oder zu einem anderen Diagramm wechselst.

## Navigationssteuerungen

Alle Diagrammtypen verfügen über eine Werkzeugleiste mit den folgenden Schaltflächen:

- **Hauptperson** – zu deiner Hauptperson zurückspringen
- **Zurück** – zur zuvor zentrierten Person zurückkehren
- **Personendetails** – die vollständige Profilseite der aktuell zentrierten Person öffnen
- **Einstellungen** – einen Dialog öffnen, um diagramspezifische Anzeigeoptionen anzupassen (siehe unten)

Alle Diagramme unterstützen **Verschieben** (klicken und ziehen) und **Zoomen** (Mausrad oder Auf- und Zuziehen).

## Diagrammeinstellungen

Im Dialog **Einstellungen** (Zahnradsymbol in der Werkzeugleiste) kannst du je nach Diagrammtyp die folgenden Optionen anpassen:

- **Maximale Vorfahrengenerationen** – wie viele Generationen von Vorfahren angezeigt werden
- **Maximale Nachkommengenerationen** – wie viele Generationen von Nachkommen angezeigt werden
- **Maximaler Verwandtschaftsgrad** – beim Verwandtschaftsdiagramm die maximale Pfadlänge, nach der gesucht wird. Hohe Werte können dazu führen, dass das Diagramm bei großen Stammbäumen langsam geladen wird.
- **Maximale Anzahl angezeigter Bilder** – begrenzt aus Performancegründen die im Diagramm angezeigten Profilfotos
- **Namensanzeigeformat** – legt fest, wie Namen auf Personenkarten angezeigt werden

Klicke auf **Zurücksetzen**, um die Standardwerte wiederherzustellen, oder auf **Schließen**, um deine Änderungen anzuwenden.

Die Einstellungen für Diagramme werden im lokalen Speicher des Browsers gespeichert und bleiben daher auf demselben Gerät sitzungsübergreifend erhalten.

## Standarddiagrammtyp

Der Diagrammtyp, der beim ersten Öffnen der Seite „Familienstammbaum“ angezeigt wird, kann in den [Benutzereinstellungen](../settings/) konfiguriert werden. Deine ausgewählte Standardeinstellung gilt auf all deinen Geräten.

## Bearbeiten des Stammbaums

Benutzer mit der Rolle „Editor“ oder einer höheren Rolle können Personen direkt aus dem Vorfahrenbaum hinzufügen und verknüpfen. Weitere Informationen findest du unter [Bearbeiten des Familienstammbaums](../tree-edit/).
