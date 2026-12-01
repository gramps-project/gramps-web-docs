---
title: Karte
description: So erkundest du die Orte deines Stammbaums auf der Karte von Gramps Web – mit historischen Karten, benutzerdefinierten Überlagerungen und einem Zeitregler.
---

Die Kartenseite zeigt alle Orte in deinem Stammbaum als interaktive Markierungen auf einer geografischen Karte an. Du erreichst sie über die Seitenleiste.

## Ortsmarkierungen

Nur Orte, für die in der Gramps-Datenbank GPS-Koordinaten gespeichert sind, werden auf der Karte angezeigt. Orte ohne Koordinaten werden stillschweigend ausgelassen. GPS-Koordinaten kannst du auf der Detailseite des Ortes festlegen (bearbeite den Ort und fülle die Felder für Breiten- und Längengrad aus).

:::tip
Wenn viele deiner Orte auf der Karte fehlen, öffne eine Ortsdetailseite und überprüfe, ob Breiten- und Längengrad festgelegt sind. Du kannst Koordinaten direkt in der Bearbeitungsansicht des Ortes hinzufügen oder korrigieren.
:::

Jeder Ort mit Koordinaten wird als Markierung angezeigt. Wenn du auf eine Markierung klickst, wird eine Zusammenfassungskarte mit dem Namen des Ortes sowie den verknüpften Ereignissen und Personen geöffnet. Klicke auf den Ortsnamen in der Karte, um die vollständige Ortsdetailseite zu öffnen.

## Suche

Das Suchfeld in der oberen linken Ecke der Karte sucht während der Eingabe und gruppiert die Ergebnisse unter drei Überschriften:

- **Orte** – Orte in deinem Stammbaum. Wenn du einen auswählst, wird die Karte dorthin verschoben und seine Markierung hervorgehoben.
- **Personen** – Personen in deinem Stammbaum. Wenn du eine auswählst, wechselt die Karte in die unten beschriebene Personenansicht [unten](#einer-person-auf-der-karte-folgen).
- **Extern** – Orte aus [OpenStreetMap](https://www.openstreetmap.org/) überall auf der Welt. Wenn du einen auswählst, wird die Karte einfach zu diesem Ort verschoben und dorthin gezoomt; die Orte deines Stammbaums werden dadurch weder gefiltert noch geändert.

Die externen Ergebnisse sind auch nützlich, wenn du Koordinaten zu einem Ort hinzufügst: Du kannst den Ort hier nachschlagen, um zu sehen, wo er sich befindet, bevor du seinen Breiten- und Längengrad eingibst.

## Einer Person auf der Karte folgen

Wenn du eine Person auswählst – entweder über das Suchfeld der Karte oder mit der Schaltfläche **In Karte öffnen** auf der Detailseite einer Person –, werden die mit den Ereignissen dieser Person verbundenen Orte angezeigt – einschließlich der Ereignisse ihrer Familien, etwa Eheschließungen –, die in chronologischer Reihenfolge durch Linien verbunden sind. Kleine Pfeile entlang jeder Linie zeigen die Reiserichtung an. So kannst du dem Leben einer Person von der Geburt bis zum Tod über die Karte folgen.

Orte auf einer Ortsdetailseite verfügen ebenfalls über eine Schaltfläche **In Karte öffnen**, die die Karte auf diesen Ort zentriert öffnet.

## Zeitregler

Der Zeitregler am unteren Seitenrand filtert anhand des Jahres der zugehörigen Ereignisse, welche Ortsmarkierungen angezeigt werden:

- Ziehe den Regler, um ein Jahr auszuwählen.
- Es werden nur Orte angezeigt, die mit Ereignissen verknüpft sind, die in das ausgewählte Zeitfenster fallen.
- Nutze diese Funktion, um nachzuverfolgen, wo deine Vorfahren zu einem bestimmten Zeitpunkt in der Geschichte gelebt haben.

## Kartenebenen

Mit einer Schaltfläche zum Wechseln der Ebenen (Symbol für übereinanderliegende Ebenen, unten links) kannst du zwischen zwei Basiskarten wählen. Darunter werden deine eigenen Kartenebenen unter „Deine Karten“ (siehe [Benutzerdefinierte Kartenüberlagerungen](#benutzerdefinierte-kartenüberlagerungen) und [Kartendateien von Orten](#kartendateien-von-orten)) sowie die Ebene [Wikidata-Gebäude](#wikidata-gebäude) unter „Extern“ aufgelistet. Jede dieser Ebenen kann ein- und ausgeschaltet werden.

Die Bezeichnungen beider Basiskarten werden in der von dir in Gramps Web ausgewählten Sprache angezeigt, sofern die Kartendaten einen Namen in dieser Sprache haben, andernfalls in der lokalen Bezeichnung.

### Basiskarte

Die Standardebene, bereitgestellt von [OpenFreeMap](https://openfreemap.org) (Liberty-Stil im hellen Modus, dunkler Stil im dunklen Modus). Dies ist eine moderne Karte für allgemeine Zwecke, die sich zum Auffinden von Orten eignet.

### Historische Karte

Wechselt die Basiskarte zu [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), einem von der Community getragenen Projekt, das die Welt so kartiert, wie sie zu verschiedenen Zeitpunkten existierte – du kannst es dir als historisches Gegenstück zu OpenStreetMap vorstellen.

Wenn die Ebene „Historische Karte“ aktiv ist, filtert der Zeitregler auch die Kartenkacheln selbst: OHM stellt die Karte so dar, wie sie im ausgewählten Jahr aussah. Dadurch werden historische Grenzen, Ortsnamen und Merkmale anstelle der modernen angezeigt. So kannst du sowohl den Aufenthaltsort deines Vorfahren als auch den zeitgenössischen geografischen und politischen Kontext in einer einzigen Ansicht sehen.

:::note
Die Abdeckung von OpenHistoricalMap variiert je nach Region und Zeitraum. In Gebieten oder Epochen mit wenigen Beiträgen werden möglicherweise nur wenige historische Details angezeigt. Wenn dir fehlende oder ungenaue historische Daten auffallen, erwäge, zu [OpenHistoricalMap beizutragen](https://www.openhistoricalmap.org) – es handelt sich um ein offenes Community-Projekt, das jede Person bearbeiten kann.
:::

## Benutzerdefinierte Kartenüberlagerungen

Zusätzlich zu den integrierten Basisebenen kannst du jedes eingescannte historische Kartenbild – das in Gramps als **Medien**-Objekt gespeichert ist – in eine benutzerdefinierte Überlagerung umwandeln, die auf der Live-Karte positioniert wird. Dies ist nützlich für Scans alter Stadtpläne, Pfarrkarten oder Grundstückskarten, die du direkt mit der modernen oder historischen Geografie vergleichen möchtest.

### Georeferenzierung eines Bildes

1. Öffne das Medienobjekt des eingescannten Kartenbildes und wechsle in den Bearbeitungsmodus.
2. Öffne die Registerkarte „Karte“ und klicke auf **Koordinaten bearbeiten**. Dadurch wird ein Georeferenzierungsdialog geöffnet, in dem das Bild neben einer Karte angezeigt wird.
3. Klicke auf **Punkt auf der Karte auswählen** und anschließend auf den Ort auf der Karte, dem ein Punkt auf dem Bild entsprechen soll. Das Bild wird zum ersten Mal auf der Karte platziert, sobald ein Punkt ausgewählt wurde.
4. Verwende den Regler **Skalierung**, um die Größe des Bildes zu ändern, und den Regler **Deckkraft**, um beim Positionieren die Basiskarte durch das Bild hindurch zu sehen.
5. Klicke auf **Bild ausrichten** und anschließend erneut auf die Karte, um das Bild zu verschieben, sodass der markierte Punkt genau ausgerichtet ist.
6. Wiederhole die Schritte für Skalierung, Deckkraft und Ausrichtung, bis das Bild mit der zugrunde liegenden Geografie übereinstimmt, und speichere es anschließend.

Im Hintergrund werden dabei die Eckkoordinaten des Bildes in einem Attribut `map:bounds` des Medienobjekts gespeichert.

### Überlagerungen auf der Kartenseite anzeigen

Sobald ein Medienobjekt auf diese Weise georeferenziert wurde, steht es automatisch als ein- und ausschaltbare Ebene auf der Kartenseite zur Verfügung. Öffne den Ebenenwechsler (Symbol für übereinanderliegende Ebenen, unten links), um jede Überlagerung unabhängig von der Basiskarte ein- oder auszublenden. Überlagerungen werden nach dem Titel des Medienobjekts aufgelistet.

Unter dem Namen jeder Überlagerung befindet sich ein Deckkraftregler, mit dem du die Basiskarte durch die Überlagerung hindurch sehen kannst.

## Kartendateien von Orten

An Orte können Kartendateien als Medienobjekte angehängt werden – zum Beispiel die Grenzen einer Pfarrei, eines Bezirks oder eines Guts oder eine Route. Unterstützt werden KML- (`.kml`), GeoJSON- (`.geojson`) und GPX-Dateien (`.gpx`).

Wenn du einen Ort auf der Karte auswählst, werden seine Kartendateien über der Karte angezeigt, wobei die in der Datei gespeicherten Farben verwendet werden, sofern vorhanden. Dies funktioniert auch für Orte ohne Koordinaten: In diesem Fall zoomt die Karte auf das von den Dateien abgedeckte Gebiet. Solange der Ort ausgewählt ist, werden seine Dateien im Ebenenwechsler unter „Deine Karten“ aufgelistet, wo du jede einzelne ausschalten kannst.

Um eine Kartendatei zu einem Ort hinzuzufügen, füge sie wie jede andere [Mediendatei](../media/) zu seiner Galerie hinzu.

## Wikidata-Gebäude

Die Ebene „Wikidata-Gebäude“ zeigt in [Wikidata](https://www.wikidata.org/) erfasste Gebäude wie Kirchen, Bauernhöfe oder Stadthäuser an. Sie ist standardmäßig ausgeschaltet und kann im Ebenenwechsler unter „Extern“ eingeschaltet werden. Gebäude werden nur angezeigt, wenn die Karte weit genug vergrößert ist. Wenn der Zeitregler aktiv ist, werden nur Gebäude angezeigt, die zum ausgewählten Zeitpunkt existierten.

Klicke auf ein Gebäude, um seine Details aus Wikidata zu sehen, beispielsweise wann es gebaut oder abgerissen wurde sowie seine Adressen, Bewohner und Eigentümer.

### Ein Gebäude als Ort speichern

Benutzer, die Objekte hinzufügen können, sehen in den Gebäudedetails eine Schaltfläche **Als Ort speichern**. Sie öffnet das Formular für einen neuen Ort, in dem der Gebäudename in deiner Sprache, ein Ortstyp (`Farm` für Bauernhöfe, andernfalls `Building`), seine Koordinaten und ein Link zum Wikidata-Element bereits eingetragen sind. Vervollständige das Formular, indem du beispielsweise den übergeordneten Ort auswählst, und speichere es.

Wenn sich ein Ort in deinem Stammbaum am selben Standort wie das Gebäude befindet, lautet die Schaltfläche stattdessen **Gespeicherten Ort öffnen** und zeigt diesen Ort an.

:::note
Der Serveradministrator kann die Ebene „Wikidata-Gebäude“ mit der Option `mapWikidata` der [Frontend-Konfiguration](../../install_setup/frontend-config/) entfernen.
:::
