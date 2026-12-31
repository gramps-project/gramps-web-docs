---
title: 'Gramps Web 26.12.2: Plugins für alle und ein Rückblick auf 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 aktiviert Plugins standardmäßig und bietet eine Auswahl an Datumsformaten. Außerdem blicken wir auf 2026 zurück und voraus auf Gramps 6.1.
---

Die letzte Veröffentlichung des Jahres (versprochen!) aktiviert **Plugins** für alle und ermöglicht dir die Auswahl, **wie Datumsangaben angezeigt werden**.
Außerdem ist jetzt ein guter Zeitpunkt, auf 2026 zurückzublicken.

## Rückblick auf 2026

Die Gramps-Web-Community ist 2026 stark gewachsen.
**58 Personen haben Code beigesteuert**, dreimal so viele wie im Vorjahr, und **etwa 70 Personen haben an den Übersetzungen gearbeitet**, in mehr als 35 Sprachen und regionalen Varianten.
**Mehr als 900 Pull Requests** wurden in die App und ihren Server integriert, verglichen mit knapp 200 im Jahr 2025.

Für dieses Wachstum gibt es zwei Hauptgründe.
Zum einen nutzen immer mehr Menschen Gramps Web, und einige von ihnen beginnen, es zu verbessern.
Der andere ist **KI**.
Programmierassistenten haben die Arbeitsweise vieler von uns an Gramps Web verändert und den Einstieg erheblich erleichtert, selbst für Menschen, die zuvor noch nie mit dem Code gearbeitet hatten.

Was wir in diesem Jahr gemeinsam entwickelt haben, ist überall in der App zu sehen.
Du kannst jetzt [Änderungen rückgängig machen](../../../../../user-guide/revisions/#undoing-a-revision) in deinem Stammbaum, die [Stammbaumdiagramme](../../../../../user-guide/tree/) und die [Karte](../../../../../user-guide/map/) wurden auf vielfältige Weise verbessert, [Gramps Web Sync](../../../../../administration/sync/) hat eine neue Benutzeroberfläche, und ein inaktiver Server benötigt etwa ein Drittel des bisherigen Arbeitsspeichers.
Auch der [KI-Assistent](../../../../../user-guide/chat/) in der App hat viel dazugelernt: Er kann jetzt Änderungen an deinem Stammbaum vorschlagen, Scans und Bildschirmfotos lesen und erklären, wie du Gramps Web verwendest.

Und heute, an Silvester, hat Gramps Web **2.000 Sterne auf GitHub** erreicht.
Das ist ein Meilenstein für uns alle: für diejenigen, die Code schreiben, übersetzen, Fehler melden, Fragen im Forum beantworten oder anderen von Gramps Web erzählen.
Wir können stolz auf das sein, was wir gemeinsam erreicht haben!

## Plugins

Plugins **fügen Gramps Web Funktionen hinzu**, ohne Gramps Web selbst zu verändern.
Sie wurden in 26.12.0 als Vorschau für Entwickler eingeführt.
Ab dieser Veröffentlichung können **Stammbaumbesitzer sie installieren**, ohne dass der Serveradministrator sie vorher aktivieren muss.
Wenn du keine installierst, ändert sich nichts.

### Warum Plugins?

Mit einer wachsenden Community kommen mehr Ideen hinzu, als eine App aufnehmen kann.
Viele davon sind für einige Benutzer großartig, aber jede Funktion in Gramps Web selbst muss auch von allen anderen gepflegt, übersetzt und verstanden werden.

Plugins schaffen Raum für diese Ideen.
Ihre Entwickler entscheiden, was ein Plugin tut und wann eine neue Version veröffentlicht wird, und kümmern sich selbst darum.
Und du hast die Wahl: Ein Plugin mit einer anderen Diagrammart oder einer anderen Methode zur Dateneingabe ist nur für diejenigen vorhanden, die es möchten.

### Plugins verwenden

Plugins können neue **Seiten**, **Dashboard-Karten**, **Stammbaumdiagramme** oder **Abschnitte** auf den Seiten von Personen, Orten und anderen Objekten hinzufügen.
Die [Liste der Plugins](../../../../../plugins/) zeigt, was bereits verfügbar ist, und wir erwarten, dass sie in den kommenden Monaten wächst.

Stammbaumbesitzer können Plugins unter **Einstellungen > Plugins** installieren, und jeder Benutzer entscheidet anschließend, ob sie geladen werden.
Ein Plugin kann alles lesen und ändern, was auch du lesen und ändern kannst. Bitte [lies dies, bevor du ein Plugin installierst](../../../../../administration/plugins/#before-you-install-a-plugin).

### Für Entwickler

Die Diagramme und die Abschnitte auf Objektseiten sind in dieser Veröffentlichung neu.
Plugins können jetzt auch Einstellungen speichern, Bilder aus dem Stammbaum anzeigen und Benutzern ermöglichen, im selben Dialog wie der Rest der App eine Person oder ein anderes Objekt auszuwählen.
Um dein eigenes Plugin zu schreiben, beginne mit dem [Entwicklerleitfaden](../../../../../development/plugins/).
Die Pluginschnittstelle kann sich weiterhin ändern, daher musst du dein Plugin möglicherweise an eine neue Version von Gramps Web anpassen.

### Wie es weitergeht

Wir werden die Möglichkeiten von Plugins auf Grundlage der Anforderungen ihrer Entwickler erweitern.
Außerdem werden wir regelmäßig prüfen, ob ein Plugin Bestandteil von Gramps Web selbst werden sollte.
Vor allem freuen wir uns auf deine Ideen!
Wenn du eine hast oder an einem Plugin arbeitest, teile sie im [Forum](https://gramps.discourse.group/c/gramps-web/28).

## Neue Funktionen und Verbesserungen

### Größere Markierungen für Orte mit mehr Ereignissen

![Karte der östlichen und zentralen Vereinigten Staaten mit kleinen und großen Markierungen, die größte südwestlich von Chicago](/blog/gramps-web-26-12-2/map-markers.png)

Auf der Karte zeigt die Größe einer [Markierung](../../../../../user-guide/map/#place-markers) jetzt an, wie viele Ereignisse dort stattgefunden haben. Dadurch fallen die für deine Familie wichtigsten Orte stärker auf.
Wie bei der Heatmap werden nur Ereignisse gezählt, die den Filtern und dem Zeitschieberegler entsprechen.
Dies wurde von [@ehochwald](https://github.com/ehochwald) beigesteuert.

### Weitere Änderungen

- **Datumsformat.** Du kannst jetzt auswählen, [wie Datumsangaben angezeigt werden](../../../../../user-guide/settings/#date-format), zum Beispiel mit dem Namen des Monats oder in der in deinem Land üblichen Reihenfolge. Beigesteuert von [@Nazivon](https://github.com/Nazivon).
- **Links zu einer Seite funktionieren, wenn du abgemeldet bist.** Wenn dir ein Verwandter einen Link zu einer Person oder einem Foto schickt, gelangst du nach der Anmeldung jetzt zu dieser Seite und nicht zur Startseite. Beigesteuert von [@kjiwa](https://github.com/kjiwa).
- **Zitate und Notizen für Zuordnungen.** Zuordnungen zwischen Personen können jetzt eigene Zitate und Notizen haben, und die Verknüpfung zwischen einer Quelle und einem Archiv kann eigene Notizen haben. Die Registerkarten **Zitate** und **Notizen** führen jetzt auch diejenigen auf, die an Namen, Attribute und andere Teile eines Datensatzes angehängt sind. Wenn du einen solchen Teil entfernst, wird dir angezeigt, was dadurch gelöscht würde. Beigesteuert von [@petermgrund](https://github.com/petermgrund).
- **Verwandte einladen.** Wenn du für jemanden ein [Konto erstellst](../../../../../administration/users/#invite-users), kannst du direkt auswählen, wer diese Person im Stammbaum ist. Diese Person ist dann ab der ersten Anmeldung ihre Hauptperson.
- **Vollständige Ortsnamen in Listen.** Die Listen der Personen, Familien und Ereignisse zeigen den vollständigen Ortsnamen an, sodass du Orte mit demselben Namen unterscheiden kannst. Beigesteuert von [@Goldloli](https://github.com/Goldloli).
- **Schnellere Suchergebnisse**, insbesondere für Personen mit vielen Ereignissen und Verwandten.
- **Das Entfernen eines Elternteils oder Kindes** auf der Seite einer Person aktualisiert jetzt auch die Familie. Zuvor behielt die Familie ihre Seite der Verknüpfung. Beigesteuert von [@akysil](https://github.com/akysil).

## Ausblick: Gramps 6.1

Der erste Veröffentlichungskandidat von [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) ist verfügbar, und eine der nächsten Versionen von Gramps Web wird darauf basieren.
Das Upgrade auf diese Version wird **eine Datenbankmigration erfordern**. Wir werden die Einzelheiten rechtzeitig bekannt geben.

## Hinweise für Administratoren

**Wir empfehlen ein Upgrade**, da die Serverkomponente, die Gramps Web API, seit Version 3.27.3 einen Sicherheitsfix enthält.
Bei der standardmäßigen Docker-Einrichtung sind keine zusätzlichen Upgrade-Schritte erforderlich.
Wenn du App und API getrennt betreibst, aktualisiere beide.

**Plugins sind jetzt standardmäßig aktiviert**, aber es wird keines installiert, bis ein Stammbaumbesitzer es installiert.
Um sie für den gesamten Server zu deaktivieren, setze [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) auf `false`.
Wenn dein Webserver eine Content Security Policy sendet, muss sie Plugins erlauben, wie dort beschrieben.

## Danke

Ein großes Dankeschön an alle, die Code zu dieser Veröffentlichung beigetragen haben:
[@akysil](https://github.com/akysil) (erster Beitrag),
[@andrew-blake](https://github.com/andrew-blake) (erster Beitrag),
[@ehochwald](https://github.com/ehochwald) (erster Beitrag),
[@Goldloli](https://github.com/Goldloli) (erster Beitrag),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (erster Beitrag),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (erster Beitrag),
[@Nazivon](https://github.com/Nazivon) und
[@petermgrund](https://github.com/petermgrund),
sowie an alle Übersetzer auf [Weblate](https://hosted.weblate.org/projects/gramps-project/).

Frohes neues Jahr!

## Alle Änderungen

Die vollständige Liste der Änderungen mit Links zu jedem Pull Request findest du in den [Versionshinweisen auf GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
