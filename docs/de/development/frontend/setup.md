---
title: Entwicklungsumgebung für das Frontend
description: So richtest du eine Entwicklungsumgebung für das Gramps-Web-Frontend ein und startest dessen Entwicklungsserver.
---

Diese Seite beschreibt die erforderlichen Schritte, um mit der Frontend-Entwicklung zu beginnen. 

## Voraussetzungen

Die empfohlene Entwicklungsumgebung verwendet Visual Studio Code mit Dev-Containern. Dieser Ansatz erstellt eine vorkonfigurierte Entwicklungsumgebung mit allen benötigten Werkzeugen.

Siehe [Einrichtung der Backend-Entwicklung](../../backend/setup/#prerequisites) für die erforderlichen Voraussetzungen.

## Erste Schritte

1. Öffne das [Gramps-Web-Frontend-Repository](https://github.com/gramps-project/gramps-web) und klicke auf „Fork“
2. Klone dein geforktes Repository mit Git auf deinen lokalen Rechner
3. Öffne das geklonte Repository in Visual Studio Code. Wähle bei entsprechender Aufforderung „Reopen in Container“ oder öffne manuell die Befehlspalette (Ctrl+Shift+P oder Cmd+Shift+P) und wähle „Dev Containers: Rebuild and Reopen in Container“ aus.
4. Warte, bis der Dev-Container erstellt und gestartet wurde. Dies kann einige Minuten dauern, insbesondere beim ersten Mal.


## Entwicklungsserver des Frontends ausführen

Um den Entwicklungsserver des Frontends auszuführen und die Auswirkungen deiner Änderungen im Browser anzuzeigen, kannst du die vordefinierten Aufgaben im Dev-Container verwenden.

Damit dies funktioniert, musst du zunächst eine Instanz des [Gramps-Web-API-Backends](../../backend/setup/#tasks) starten. Am einfachsten geht das mit dem Backend-Dev-Container und indem du die Aufgabe [„Serve Web API“ ausführen](../../backend/setup/#tasks) in einem separaten VS-Code-Fenster startest.

Sobald das Backend ausgeführt wird, kannst du den Entwicklungsserver des Frontends starten, indem du in der Befehlspalette (Ctrl+Shift+P oder Cmd+Shift+P) „Tasks: Run Task“ auswählst und anschließend „Serve Gramps Web frontend“ auswählst.

Dadurch wird der Entwicklungsserver des Frontends auf Port 8001 gestartet. Du kannst ihn in deinem Browser unter `http://localhost:8001` aufrufen. Der Browser wird automatisch neu geladen, wenn du Änderungen am Frontend-Code vornimmst, sodass du die Auswirkungen deiner Änderungen sofort sehen kannst.
