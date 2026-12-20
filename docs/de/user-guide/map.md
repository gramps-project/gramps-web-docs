---
title: Karte
description: So erkundest du die Orte deines Stammbaums auf der Karte von Gramps Web – mit historischen Karten, benutzerdefinierten Überlagerungen und einem Zeitschieberegler.
---

Die Kartenseite zeigt alle Orte in deinem Stammbaum als interaktive Markierungen auf einer geografischen Karte an. Du erreichst sie über die Seitenleiste.

## Ortsmarkierungen

Nur Orte, für die in der Gramps-Datenbank GPS-Koordinaten gespeichert sind, werden auf der Karte angezeigt. Orte ohne Koordinaten werden stillschweigend ausgelassen. GPS-Koordinaten kannst du auf der Detailseite des Ortes festlegen (bearbeite den Ort und fülle die Felder für den Breiten- und Längengrad aus).

:::tip
Wenn viele deiner Orte auf der Karte fehlen, öffne eine Ortsdetailseite und überprüfe, ob Breiten- und Längengrad festgelegt sind. Du kannst Koordinaten direkt in der Bearbeitungsansicht des Ortes hinzufügen oder korrigieren.
:::

Jeder Ort mit Koordinaten wird als Markierung angezeigt. Wenn du auf eine Markierung klickst, öffnet sich eine Zusammenfassungskarte mit dem Ortsnamen sowie den verknüpften Ereignissen und Personen. Klicke auf den Ortsnamen in der Karte, um die vollständige Ortsdetailseite zu öffnen.

## Suche

Das Suchfeld in der oberen linken Ecke der Karte sucht während der Eingabe und gruppiert die Ergebnisse unter drei Überschriften:

- **Orte** – Orte in deinem Stammbaum. Wenn du einen auswählst, wird die Karte dorthin verschoben und seine Markierung hervorgehoben.
- **Personen** – Personen in deinem Stammbaum. Wenn du eine auswählst, wechselt die Karte in die [unten beschriebene](#einer-person-auf-der-karte-folgen) Personenansicht.
- **Extern** – Orte aus [OpenStreetMap](https://www.openstreetmap.org/) überall auf der Welt. Wenn du einen auswählst, wird die Karte einfach auf diesen Ort verschoben und dorthin gezoomt; die Orte deines Stammbaums werden dadurch weder gefiltert noch geändert.

Die externen Ergebnisse sind auch beim Hinzufügen von Koordinaten zu einem Ort nützlich: Du kannst den Ort hier nachschlagen, um zu sehen, wo er sich befindet, bevor du seinen Breiten- und Längengrad eingibst.

## Einer Person auf der Karte folgen

Wenn du eine Person auswählst – über das Suchfeld der Karte oder mit der Schaltfläche **Auf Karte öffnen** auf der Detailseite einer Person –, werden die mit den Ereignissen dieser Person verbundenen Orte angezeigt – einschließlich der Ereignisse ihrer Familien, etwa Eheschließungen –, die in chronologischer Reihenfolge durch Linien verbunden sind. Kleine Pfeile entlang jeder Linie zeigen die Bewegungsrichtung an, sodass du dem Leben einer Person von der Geburt bis zum Tod auf der Karte folgen kannst.

**Vorfahren** in der Karte der Person fügt die Ereignisse aller ihrer Vorfahren hinzu.

Orte auf einer Ortsdetailseite verfügen ebenfalls über eine Schaltfläche **Auf Karte öffnen**, die die Karte zentriert auf diesem Ort öffnet.

## Zeitschieberegler

Der Zeitschieberegler am unteren Rand der Seite filtert die angezeigten Ortsmarkierungen anhand des Jahres der zugehörigen Ereignisse:

- Ziehe den Regler, um ein Jahr auszuwählen.
- Nur Orte, die mit Ereignissen innerhalb des ausgewählten Zeitfensters verknüpft sind, werden angezeigt.
- Verwende dies, um nachzuverfolgen, wo deine Vorfahren zu einem bestimmten Zeitpunkt in der Geschichte lebten.

## Kartenebenen

Mit einer Schaltfläche zum Wechseln der Ebenen (Symbol mit übereinanderliegenden Ebenen, unten links) kannst du zwischen zwei Basiskarten wählen. Darunter werden deine eigenen Kartenebenen unter „Deine Karten“ (siehe [Benutzerdefinierte Kartenüberlagerungen](#benutzerdefinierte-kartenüberlagerungen) und [Kartendateien von Orten](#kartendateien-von-orten)) sowie die Ebene [Wikidata-Gebäude](#wikidata-gebäude) unter „Extern“ aufgeführt. Jede dieser Ebenen kann ein- und ausgeschaltet werden.

Die Bezeichnungen beider Basiskarten werden in der von dir in Gramps Web ausgewählten Sprache angezeigt, sofern die Kartendaten einen Namen in dieser Sprache haben, andernfalls in der lokalen Bezeichnung.

### Basiskarte

Die standardmäßig verwendete Ebene wird von [OpenFreeMap](https://openfreemap.org) bereitgestellt (Liberty-Stil im hellen Modus, dunkler Stil im dunklen Modus). Dies ist eine moderne Karte für allgemeine Zwecke, die sich zum Auffinden von Orten eignet.

### Historische Karte

Wechselt die Basiskarte zu [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), einem von der Gemeinschaft getragenen Projekt, das die Welt so kartiert, wie sie zu verschiedenen Zeitpunkten existierte – stell es dir als historisches Gegenstück zu OpenStreetMap vor.

Wenn die Ebene „Historische Karte“ aktiv ist, filtert der Zeitschieberegler auch die Kartenkacheln selbst: OHM stellt die Karte so dar, wie sie im ausgewählten Jahr aussah. Dadurch werden historische Grenzen, Ortsnamen und Merkmale anstelle der modernen angezeigt. So kannst du sowohl den Ort deines Vorfahren als auch den zeitgenössischen geografischen und politischen Kontext in einer einzigen Ansicht sehen.

:::note
Die Abdeckung von OpenHistoricalMap variiert je nach Region und Zeitraum. In Gebieten oder Epochen mit wenigen Beiträgen werden möglicherweise nur wenige historische Details angezeigt. Wenn dir fehlende oder ungenaue historische Daten auffallen, erwäge, zu [OpenHistoricalMap beizutragen](https://www.openhistoricalmap.org) – es ist ein offenes Gemeinschaftsprojekt, das jeder bearbeiten kann.
:::

### Heatmap

Unter **Orte** kann der Ebenenumschalter anstelle der Markierungen eine Heatmap anzeigen. Jeder Ort wird anhand der Anzahl seiner Ereignisse gezählt, die den Filtern und dem Zeitschieberegler entsprechen, nicht anhand der Anzahl der Personen. Wenn du bis auf die Ebene einzelner Städte hineinzoomst, weicht die Heatmap den Markierungen.

## Benutzerdefinierte Kartenüberlagerungen

Zusätzlich zu den integrierten Basisebenen kannst du jedes gescannte historische Kartenbild – das in Gramps als **Medienobjekt** gespeichert ist – in eine benutzerdefinierte Überlagerung umwandeln, die auf der aktuellen Karte positioniert wird. Dies ist nützlich für Scans alter Stadtpläne, Pfarrkarten oder Grundstückskarten, die du direkt mit der modernen oder historischen Geografie vergleichen möchtest.

### Georeferenzierung eines Bildes

1. Öffne das Medienobjekt mit dem gescannten Kartenbild und wechsle in den Bearbeitungsmodus.
2. Öffne die Registerkarte „Karte“ und klicke auf **Koordinaten bearbeiten**. Dadurch wird ein Georeferenzierungsdialog mit dem Bild neben einer Karte geöffnet.
3. Klicke auf **Punkt auf der Karte auswählen** und anschließend auf der Karte auf den Ort, dem ein Punkt auf dem Bild entsprechen soll. Sobald ein Punkt ausgewählt wurde, wird das Bild erstmals auf der Karte platziert.
4. Verwende den Schieberegler **Skalierung**, um die Größe des Bildes zu ändern, und den Schieberegler **Deckkraft**, um beim Positionieren die Basiskarte durch das Bild hindurch zu sehen.
5. Klicke auf **Bild ausrichten** und anschließend erneut auf die Karte, um das Bild so zu verschieben, dass der markierte Punkt genau ausgerichtet ist.
6. Wiederhole die Schritte für Skalierung, Deckkraft und Ausrichtung, bis das Bild mit der zugrunde liegenden Geografie übereinstimmt, und speichere anschließend.

Im Hintergrund werden dabei die Eckkoordinaten des Bildes in einem `map:bounds`-Attribut des Medienobjekts gespeichert.

### Überlagerungen auf der Kartenseite anzeigen

Sobald ein Medienobjekt auf diese Weise georeferenziert wurde, steht es automatisch als umschaltbare Ebene auf der Kartenseite zur Verfügung. Öffne den Ebenenumschalter (Symbol mit übereinanderliegenden Ebenen, unten links), um jede Überlagerung unabhängig von der Basiskarte ein- oder auszublenden. Überlagerungen werden nach dem Titel des Medienobjekts aufgelistet.

Unter dem Namen jeder Überlagerung befindet sich ein Schieberegler für die Deckkraft, sodass du die Basiskarte durch die Überlagerung hindurch sehen kannst.

## Kartendateien von Orten

An Orte können Kartendateien als Medienobjekte angehängt werden – zum Beispiel die Grenzen einer Pfarrei, eines Bezirks oder eines Gutshofs oder eine Route. Unterstützt werden KML-Dateien (`.kml`), GeoJSON-Dateien (`.geojson`) und GPX-Dateien (`.gpx`).

Wenn du einen Ort auf der Karte auswählst, werden seine Kartendateien über der Karte gezeichnet, wobei die in der Datei gespeicherten Farben verwendet werden, sofern vorhanden. Dies funktioniert auch für Orte ohne Koordinaten: Die Karte zoomt dann auf das von den Dateien abgedeckte Gebiet. Solange der Ort ausgewählt ist, werden seine Dateien im Ebenenumschalter unter „Deine Karten“ aufgelistet, wo du sie einzeln deaktivieren kannst.

Um eine Kartendatei zu einem Ort hinzuzufügen, füge sie wie jede andere [Mediendatei](../media/) zur Galerie des Ortes hinzu.

## Wikidata-Gebäude

Die Ebene „Wikidata-Gebäude“ zeigt in [Wikidata](https://www.wikidata.org/) erfasste Gebäude wie Kirchen, Bauernhöfe oder Stadthäuser. Sie ist standardmäßig deaktiviert und kann im Ebenenumschalter unter „Extern“ eingeschaltet werden. Gebäude werden nur angezeigt, wenn weit genug in die Karte hineingezoomt wurde. Wenn der Zeitschieberegler aktiv ist, werden nur Gebäude angezeigt, die zum ausgewählten Zeitpunkt bereits existierten.

Klicke auf ein Gebäude, um seine Details aus Wikidata anzuzeigen, etwa wann es gebaut oder abgerissen wurde sowie seine Adressen, Bewohner und Eigentümer.

### Ein Gebäude als Ort speichern

Benutzer, die Objekte hinzufügen können, sehen in den Gebäudedetails eine Schaltfläche **Als Ort speichern**. Sie öffnet das Formular für einen neuen Ort, das mit dem Gebäudenamen in deiner Sprache, einem Ortstyp (`Farm` für Bauernhöfe, andernfalls `Building`), seinen Koordinaten und einem Link zum Wikidata-Objekt vorausgefüllt ist. Vervollständige das Formular, beispielsweise durch Auswahl des übergeordneten Ortes, und speichere es.

Wenn sich ein Ort in deinem Stammbaum am selben Standort wie das Gebäude befindet, lautet die Schaltfläche stattdessen **Gespeicherten Ort öffnen** und zeigt diesen Ort an.

:::note
Der Serveradministrator kann die Ebene „Wikidata-Gebäude“ mit der Option `mapWikidata` der [Frontend-Konfiguration](../../install_setup/frontend-config/) entfernen.
:::
