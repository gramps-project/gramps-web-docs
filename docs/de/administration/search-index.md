---
title: Suchindex
description: Wie der Volltextsuchindex eines Gramps-Web-Stammbaums aktuell gehalten und neu erstellt wird.
---

Der Abschnitt **Suchindex** in den [Administrationseinstellungen](../settings/) zeigt den Status des Volltextsuchindex an und ermöglicht dir, ihn neu zu erstellen.

## Suchindex verwalten

Gramps Web verwaltet einen Volltextsuchindex, der normalerweise bei jeder Datenänderung automatisch aktualisiert wird. Die Statusanzeige zeigt, wie viele Objekte derzeit indiziert sind, im Vergleich zur Gesamtzahl der Objekte.

Klicke auf **Suchindex aktualisieren**, um eine vollständige Neuerstellung auszulösen. Während der Aufgabe, die im Hintergrund ausgeführt wird, wird ein Fortschrittsindikator angezeigt. Dies ist nur selten erforderlich.

Wenn ein Stammbaum noch keinen Suchindex besitzt, beispielsweise nach einem Server-Upgrade, durch das sich das Indexformat geändert hat, erstellt Gramps Web ihn beim ersten Öffnen des Stammbaums im Hintergrund. Während der Erstellung wird im Abschnitt anstelle der Anzahl „Der Suchindex wird erstellt.“ angezeigt, **Suchindex aktualisieren** ist deaktiviert und die Suchergebnisse sind möglicherweise unvollständig. Die Erstellung wird in den [Benachrichtigungen](../../user-guide/notifications/) als Aufgabe „Suchindex aktualisieren“ angezeigt.
