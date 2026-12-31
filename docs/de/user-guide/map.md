---
title: Karte
description: So erkundest du die Orte deines Stammbaums auf der Karte von Gramps Web – mit historischen Karten, benutzerdefinierten Überlagerungen und einem Zeitschieberegler.
---

Die Kartenseite zeigt alle Orte in deinem Stammbaum als interaktive Markierungen auf einer geografischen Karte an. Du erreichst sie über die Seitenleiste.

## Ortsmarkierungen

Auf der Karte werden nur Orte angezeigt, für die GPS-Koordinaten in der Gramps-Datenbank gespeichert sind. Orte ohne Koordinaten werden stillschweigend ausgelassen. GPS-Koordinaten können auf der Detailseite des Ortes festgelegt werden (bearbeite den Ort und fülle die Felder für Breitengrad und Längengrad aus).

:::tip
Wenn viele deiner Orte auf der Karte fehlen, öffne eine Ortsdetailseite und überprüfe, ob Breitengrad und Längengrad festgelegt sind. Du kannst Koordinaten direkt in der Bearbeitungsansicht des Ortes hinzufügen oder korrigieren.
:::

Jeder Ort mit Koordinaten wird als Markierung angezeigt. Je mehr Ereignisse ein Ort hat, desto größer ist seine Markierung; es werden nur Ereignisse gezählt, die den Filtern und dem Zeitschieberegler entsprechen. Wenn du auf eine Markierung klickst, wird eine Übersichtskarte mit dem Namen des Ortes und den damit verknüpften Ereignissen und Personen geöffnet. Klicke auf den Ortsnamen in der Karte, um die vollständige Ortsdetailseite zu öffnen.

## Suche

Das Suchfeld in der oberen linken Ecke der Karte sucht während deiner Eingabe und gruppiert die Ergebnisse unter drei Überschriften:

- **Orte** – Orte in deinem Stammbaum. Wenn du einen auswählst, wird die Karte dorthin verschoben und seine Markierung hervorgehoben.
- **Personen** – Personen in deinem Stammbaum. Wenn du eine auswählst, wechselt die Karte in die unten beschriebene Personenansicht [siehe unten](#einer-person-auf-der-karte-folgen).
- **Extern** – Orte aus [OpenStreetMap](https://www.openstreetmap.org/) überall auf der Welt. Wenn du einen auswählst, wird die Karte einfach zu diesem Ort verschoben und herangezoomt; die Orte deines Stammbaums werden dadurch weder gefiltert noch geändert.

Die externen Ergebnisse sind auch nützlich, wenn du Koordinaten zu einem Ort hinzufügst: Du kannst den Ort hier suchen, um zu sehen, wo er sich befindet, bevor du seinen Breitengrad und Längengrad eingibst.

## Einer Person auf der Karte folgen

Wenn du eine Person auswählst – über das Suchfeld der Karte oder mit der Schaltfläche **In Karte öffnen** auf der Detailseite einer Person –, werden die mit den Ereignissen dieser Person verbundenen Orte angezeigt – einschließlich der Ereignisse ihrer Familien, etwa Eheschließungen –, die in chronologischer Reihenfolge durch Linien verbunden sind. Kleine Pfeile auf den Linien zeigen die Bewegungsrichtung an, sodass du dem Leben einer Person von der Geburt bis zum Tod auf der Karte folgen kannst.

**Vorfahren** in der Personenkarte fügt die Ereignisse aller Vorfahren der Person hinzu.

Orte auf einer Ortsdetailseite verfügen ebenfalls über eine Schaltfläche **In Karte öffnen**, die die Karte auf diesen Ort zentriert öffnet.

## Zeitschieberegler

Der Zeitschieberegler am unteren Seitenrand filtert, welche Ortsmarkierungen anhand des Jahres der zugehörigen Ereignisse angezeigt werden:

- Ziehe den Reglergriff, um ein Jahr auszuwählen.
- Es werden nur Orte angezeigt, die mit Ereignissen verknüpft sind, die in das ausgewählte Zeitfenster fallen.
- Verwende diese Funktion, um nachzuverfolgen, wo deine Vorfahren zu einem bestimmten Zeitpunkt in der Geschichte lebten.

## Kartenebenen

Mit einer Schaltfläche zur Ebenenauswahl (Symbol für gestapelte Ebenen, unten links) kannst du zwischen zwei Basiskarten wählen. Darunter werden deine eigenen Kartenebenen unter „Deine Karten“ (siehe [Benutzerdefinierte Kartenüberlagerungen](#benutzerdefinierte-kartenüberlagerungen) und [Kartendateien von Orten](#kartendateien-von-orten)) sowie die Ebene [Wikidata-Gebäude](#wikidata-gebäude) unter „Extern“ aufgeführt. Jede dieser Ebenen kann ein- und ausgeschaltet werden.

Die Bezeichnungen beider Basiskarten werden in der von dir in Gramps Web ausgewählten Sprache angezeigt, sofern die Kartendaten einen Namen in dieser Sprache besitzen, andernfalls im lokalen Namen.

### Basiskarte

Die Standardebene, bereitgestellt von [OpenFreeMap](https://openfreemap.org) (Liberty-Stil im hellen Modus, dunkler Stil im dunklen Modus). Dies ist eine moderne Karte für allgemeine Zwecke, die sich zum Auffinden von Orten eignet.

### Historische Karte

Wechselt die Basiskarte zu [OpenHistoricalMap](https://www.openhistoricalmap.org) (OHM), einem von der Gemeinschaft getragenen Projekt, das die Welt so kartiert, wie sie zu verschiedenen Zeitpunkten existierte – du kannst es dir als historisches Gegenstück zu OpenStreetMap vorstellen.

Wenn die Ebene „Historische Karte“ aktiv ist, filtert der Zeitschieberegler auch die Kartenkacheln selbst: OHM rendert die Karte so, wie sie im ausgewählten Jahr aussah, sodass historische Grenzen, Ortsnamen und Merkmale anstelle der modernen angezeigt werden. Dadurch kannst du sowohl den Aufenthaltsort deines Vorfahren als auch den zeitgenössischen geografischen und politischen Kontext in einer einzigen Ansicht sehen.

:::note
Die Abdeckung von OpenHistoricalMap variiert je nach Region und Zeitraum. In Gebieten oder Epochen mit wenigen Beiträgen sind möglicherweise nur wenige historische Details verfügbar. Wenn dir fehlende oder ungenaue historische Daten auffallen, solltest du eine [Mitarbeit an OpenHistoricalMap](https://www.openhistoricalmap.org) in Betracht ziehen – es handelt sich um ein offenes Gemeinschaftsprojekt, das von jeder Person bearbeitet werden kann.
:::

### Heatmap

Unter **Orte** kann die Ebenenauswahl anstelle der Markierungen eine Heatmap anzeigen. Jeder Ort wird anhand der Anzahl seiner Ereignisse gezählt, die den Filtern und dem Zeitschieberegler entsprechen, nicht anhand der Anzahl der Personen. Wenn du bis zur Ebene einzelner Städte hineinzoomst, weicht die Heatmap den Markierungen.

## Benutzerdefinierte Kartenüberlagerungen

Zusätzlich zu den integrierten Basisebenen kannst du jedes gescannte historische Kartenbild – das in Gramps als **Medien**-Objekt gespeichert ist – in eine benutzerdefinierte Überlagerung umwandeln, die auf der Live-Karte positioniert wird. Dies ist nützlich für Scans alter Stadtpläne, Pfarrkarten oder Flurkarten, die du direkt mit der modernen oder historischen Geografie vergleichen möchtest.

### Georeferenzierung eines Bildes

1. Öffne das Medienobjekt des gescannten Kartenbildes und wechsle in den Bearbeitungsmodus.
2. Öffne die Registerkarte „Karte“ und klicke auf **Koordinaten bearbeiten**. Dadurch wird ein Georeferenzierungsdialog mit dem Bild neben einer Karte geöffnet.
3. Klicke auf **Einen Punkt auf der Karte auswählen** und anschließend auf den Ort auf der Karte, dem ein Punkt auf dem Bild entsprechen soll. Das Bild wird zum ersten Mal auf der Karte platziert, sobald ein Punkt ausgewählt wurde.
4. Verwende den Regler **Skalierung**, um die Größe des Bildes zu ändern, und den Regler **Deckkraft**, um beim Positionieren die Basiskarte hindurchzusehen.
5. Klicke auf **Bild ausrichten** und anschließend erneut auf die Karte, um das Bild zu verschieben, sodass der markierte Punkt genau ausgerichtet ist.
6. Wiederhole die Schritte für Skalierung, Deckkraft und Ausrichtung, bis das Bild mit der zugrunde liegenden Geografie übereinstimmt, und speichere anschließend.

Im Hintergrund werden dabei die Eckkoordinaten des Bildes in einem `map:bounds`-Attribut des Medienobjekts gespeichert.

### Überlagerungen auf der Kartenseite anzeigen

Sobald ein Medienobjekt auf diese Weise georeferenziert wurde, steht es auf der Kartenseite automatisch als ein- und ausschaltbare Ebene zur Verfügung. Öffne die Ebenenauswahl (Symbol für gestapelte Ebenen, unten links), um jede Überlagerung unabhängig von der Basiskarte ein- oder auszublenden. Überlagerungen werden nach dem Titel des Medienobjekts aufgelistet.

Unter dem Namen jeder Überlagerung befindet sich ein Regler für die Deckkraft, sodass du die Basiskarte hindurchsehen kannst.

## Kartendateien von Orten

An Orte können Kartendateien als Medienobjekte angehängt werden – beispielsweise die Grenzen einer Pfarrei, eines Bezirks oder eines Guts oder eine Route. Unterstützt werden KML- (`.kml`), GeoJSON- (`.geojson`) und GPX-Dateien (`.gpx`).

Wenn du einen Ort auf der Karte auswählst, werden seine Kartendateien über der Karte gezeichnet, wobei die in der Datei gespeicherten Farben verwendet werden, sofern vorhanden. Dies funktioniert auch für Orte ohne Koordinaten: Die Karte zoomt dann auf das von den Dateien abgedeckte Gebiet. Solange der Ort ausgewählt ist, werden seine Dateien in der Ebenenauswahl unter „Deine Karten“ aufgelistet, wo du jede davon ausschalten kannst.

Um eine Kartendatei zu einem Ort hinzuzufügen, füge sie wie jede andere [Mediendatei](../media/) zur Galerie des Ortes hinzu.

## Wikidata-Gebäude

Die Ebene „Wikidata-Gebäude“ zeigt in [Wikidata](https://www.wikidata.org/) erfasste Gebäude an, etwa Kirchen, Bauernhöfe oder Stadthäuser. Sie ist standardmäßig ausgeschaltet und kann in der Ebenenauswahl unter „Extern“ eingeschaltet werden. Gebäude werden nur angezeigt, wenn weit genug hineingezoomt wurde. Wenn der Zeitschieberegler aktiv ist, werden nur Gebäude angezeigt, die zum ausgewählten Zeitpunkt existierten.

Klicke auf ein Gebäude, um seine Details aus Wikidata anzuzeigen, etwa wann es errichtet oder abgerissen wurde, seine Adressen, Bewohner und Eigentümer.

### Ein Gebäude als Ort speichern

Benutzer, die Objekte hinzufügen können, sehen in den Gebäudedetails eine Schaltfläche **Als Ort speichern**. Sie öffnet das Formular für einen neuen Ort, in dem der Gebäudename in deiner Sprache, ein Ortstyp (`Farm` für Bauernhöfe, andernfalls `Building`), seine Koordinaten und ein Link zum Wikidata-Element vorausgefüllt sind. Vervollständige das Formular, indem du beispielsweise den übergeordneten Ort auswählst, und speichere es.

Wenn sich ein Ort in deinem Stammbaum am selben Standort wie das Gebäude befindet, lautet die Schaltfläche stattdessen **Gespeicherten Ort öffnen** und zeigt diesen Ort an.

:::note
Der Serveradministrator kann die Ebene „Wikidata-Gebäude“ mit der Option `mapWikidata` der [Frontend-Konfiguration](../../install_setup/frontend-config/) entfernen.
:::
