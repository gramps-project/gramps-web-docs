---
title: 'Gramps Web 26.12.1: neue Stammbaumdiagramme, Aufgabenboard und Heatmap'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 ergänzt ein Diagramm der Lebensspannen, ein zweiseitiges Fächerdigramm, ein Diagramm der Verwandtschaft zweier Personen, ein Board für Rechercheaufgaben und eine Heatmap deiner Orte.
---

Pünktlich zu den Feiertagen bietet Gramps Web 26.12.1 mehrere neue Möglichkeiten, deinen Stammbaum zu betrachten: die Lebensspannen deiner Vorfahren auf einer gemeinsamen Zeitachse, ein Fächerdigramm mit Partner und Kindern sowie ein Diagramm der Verwandtschaft zweier beliebiger Personen.
Rechercheaufgaben können als Board angezeigt werden, die Karte verfügt über eine Heatmap und die Seite zur Benutzerverwaltung wurde neu gestaltet.

## Stammbau﻿mdiagramme

### Lebensspannen

![Diagramm der Lebensspannen von Georg V. mit Balken für seine Großeltern, Eltern und Kinder auf einer gemeinsamen Zeitachse](/blog/gramps-web-26-12-1/lifespans.png)

Das neue Diagramm [Lebensspannen](../../../../../user-guide/tree/#lifespans) zeigt eine Person, ihre Vorfahren und ihre Kinder als Balken auf einer gemeinsamen Zeitachse, gruppiert nach Generation.
Du siehst auf einen Blick, wer zur selben Zeit lebte, zum Beispiel, ob jemand seine Urgroßeltern gekannt haben könnte.
Eheschließungen und die Geburten der Kinder werden zusammen mit dem Alter des Elternteils auf den Balken markiert.
Wenn ein Datum nur ungefähr bekannt ist oder fehlt, wird der Balken ausgeblendet.
Dieses Diagramm wurde von [@sharst](https://github.com/sharst) beigesteuert.

### Zweiseitiges Fächerdigramm

![Zweiseitiges Fächerdigramm von Georg V. mit drei Generationen aufgefächerter Vorfahren über ihm sowie seiner Frau Mary von Teck und ihren Kindern unter ihm](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Das Fächerdigramm kann jetzt den Partner und die Kinder einer Person unterhalb der Vorfahren anzeigen.
Um dorthin zu wechseln, stelle den Typ des Fächerdigramms in den [Diagrammeinstellungen](../../../../../user-guide/tree/#fan-chart) auf **2-Way Fan Chart**.
Namen werden in beiden Arten von Fächerdigrammen ebenfalls gleichmäßiger platziert und sind leichter zu lesen.
Beide Verbesserungen wurden von [@michaelarnauts](https://github.com/michaelarnauts) beigesteuert.

### Verwandtschaft zweier Personen

![Verwandtschaftsdiagramm, das Georg V. und Nikolaus II. über ihre Mütter, die Schwestern Alexandra und Dagmar von Dänemark, sowie ihre Großeltern Christian IX. und Louise von Hessen-Kassel verbindet](/blog/gramps-web-26-12-1/relationship.png)

Im [Verwandtschaftsdiagramm](../../../../../user-guide/tree/#relationship-graph) kannst du jetzt eine zweite Person auswählen, um zu sehen, wie die beiden miteinander verbunden sind.
Das Diagramm zeigt dann nur die Personen, die sie durch Blutsverwandtschaft oder Heirat beziehungsweise ausschließlich durch Blutsverwandtschaft verbinden.
Auf der Seite einer Person verweist die Verwandtschaft zur Hauptperson jetzt auf dieses Diagramm, sodass du sehen kannst, was sich hinter einer Bezeichnung wie „Cousin zweiten Grades, einmal entfernt“ verbirgt.

Das Verwandtschaftsdiagramm ist in großen Familien ebenfalls leichter nachzuvollziehen: Parallele Linien liegen weiter auseinander, und Linien verschiedener Familien weisen an ihren Kreuzungspunkten eine kleine Lücke auf.

## Aufgabenboard

![Aufgabenboard mit den Spalten Offen, In Bearbeitung, Blockiert und Erledigt sowie Rechercheaufgaben wie „Den Taufeintrag von Mary von Teck finden“ mit Etiketten, Priorität und Alter](/blog/gramps-web-26-12-1/task-board.png)

[Rechercheaufgaben](../../../../../user-guide/tasks/#board-view) können jetzt als Board mit einer Spalte pro Status angezeigt werden.
Ziehe eine Aufgabe in eine andere Spalte, wenn du mit der Arbeit daran beginnst, nicht weiterkommst oder sie abschließt.
Die Liste ist weiterhin vorhanden und gruppiert die Aufgaben jetzt nach Status oder Priorität.
Das Board und die gruppierte Liste wurden von [@Spenhouet](https://github.com/Spenhouet) beigesteuert.

Erledigte Aufgaben werden jetzt 14 Tage nach ihrer letzten Änderung in der Liste und auf dem Board ausgeblendet.
Sie werden nicht gelöscht: Du kannst sie jederzeit wieder anzeigen oder [die Anzahl der Tage ändern oder diese Funktion deaktivieren](../../../../../user-guide/tasks/#hidden-done-tasks).

## Heatmap

![Heatmap von Orten in England und Irland mit den meisten Ereignissen rund um London und Windsor sowie der Ebenenauswahl mit den Einstellungen für Größe und Intensität](/blog/gramps-web-26-12-1/heat-map.png)

In einem großen Stammbaum machen Hunderte von Markierungen auf der Karte es schwierig zu erkennen, wo sich das Leben deiner Familie hauptsächlich abgespielt hat.
Die [Heatmap](../../../../../user-guide/map/#heat-map) zeigt dies anhand der Anzahl der Ereignisse an jedem Ort.
Sie funktioniert zusammen mit den Filtern und dem Zeitschieberegler, sodass du verfolgen kannst, wie eine Familie im Laufe der Jahrhunderte umgezogen ist, oder nur die Vorfahren einer Person betrachten kannst.
Die Heatmap wurde ebenfalls von [@Spenhouet](https://github.com/Spenhouet) beigesteuert.

## Benutzer verwalten

![Seite zur Benutzerverwaltung mit einem ausstehenden Konto oberhalb der Benutzerliste, in der die Benutzer mit ihrem Bild oder ihren Initialen, ihrer E-Mail-Adresse, Rolle und verknüpften Person angezeigt werden](/blog/gramps-web-26-12-1/manage-users.png)

Die Seite zum [Verwalten von Benutzern](../../../../../administration/users/) wurde neu gestaltet.
Neue Konten, die auf eine Genehmigung warten, werden jetzt oben separat aufgeführt, sodass du nicht mehr zwischen allen Benutzern nach ihnen suchen musst.
Die Liste zeigt die Person im Stammbaum, mit der jedes Konto verknüpft ist, kann sortiert werden und ist auf einem Telefon nutzbar.

## Weitere Verbesserungen

- **Übersichtlichere Berichtsoptionen.** Jede Option zeigt jetzt ihren eigenen Namen an. Zuvor zeigten Berichte wie das Statistikdiagramm neben mehreren Optionen denselben Hilfetext an.
- **Objektnamen bleiben in Listen lesbar**, etwa auf dem Dashboard, wenn ein Objekt viele Etiketten hat.
- **Korrigierte Verwandtschaftsbeziehungen.** Direkte Vorfahren, beginnend bei den Urgroßeltern, werden nicht mehr zusätzlich als Stiefverwandte bezeichnet.
- **Unsichere Datumsangaben auf der Zeitleiste** werden jetzt korrekt behandelt, wenn du sie auf einen Zeitraum beschränkst.
- **Sehr große Stammbäume** mit mehr als etwa 330.000 Objekten können wieder ohne einen Fehler des Suchindexes importiert werden.

## Hinweise für Administratoren

**Wir empfehlen, alle Server zu aktualisieren, da Gramps Web API 3.27.2 Fehler bei zwei Sicherheitsproblemen behebt:**

- Editoren konnten Berichte verwenden, um Bilddateien [außerhalb des Medienordners](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784) zu lesen. Mediendateien in S3 oder einem anderen Objektspeicher waren nicht betroffen. Bilder in [Berichten](../../../../../user-guide/reports/#running-a-report) wurden nie offiziell unterstützt, und die Bildoptionen wurden entfernt.
- Hochgeladene HTML-Dateien konnten [Skripte im Browser ausführen](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) von Benutzern, die sie öffneten. HTML-Dateien und SVG-Bilder werden jetzt heruntergeladen, statt geöffnet zu werden.

Bei der standardmäßigen Docker-Einrichtung sind keine zusätzlichen Aktualisierungsschritte erforderlich. Wenn du die App und die API getrennt ausführst, aktualisiere beide.

## Danke

Ein großes Dankeschön an alle, die Code zu dieser Version beigetragen haben:
[@jat255](https://github.com/jat255) (erster Beitrag),
[@michaelarnauts](https://github.com/michaelarnauts) (erster Beitrag),
[@sharst](https://github.com/sharst) und
[@Spenhouet](https://github.com/Spenhouet) (erster Beitrag),
sowie an alle Übersetzer auf [Weblate](https://hosted.weblate.org/projects/gramps-project/), die dafür sorgen, dass Gramps Web in so vielen Sprachen verfügbar ist.

## Alle Änderungen

Die vollständige Liste der Änderungen mit Links zu jedem Pull Request findest du in den [Release Notes auf GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
