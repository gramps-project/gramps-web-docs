---
title: Einrichtung der Backend-Entwicklung
description: So richtest du mit Docker, VS Code und Dev-Containern eine Entwicklungsumgebung für die Gramps Web API ein und führst Aufgaben aus und debugst.
---

Diese Seite führt die erforderlichen Schritte zum Start der Entwicklung der [Gramps Web API](https://github.com/gramps-project/gramps-web-api) auf, des Backends (Serverkomponente) von Gramps Web.


## Voraussetzungen

Die empfohlene Entwicklungsumgebung verwendet Visual Studio Code mit Dev-Containern. Dieser Ansatz erstellt eine vorkonfigurierte Entwicklungsumgebung mit allen benötigten Werkzeugen. Für den Einstieg benötigst du die folgenden Komponenten:

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/) mit installierter [Dev-Containers-Erweiterung](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
- [Git](https://git-scm.com)

Du kannst Linux, macOS oder Windows als Betriebssystem verwenden.


## Erste Schritte

1. Öffne das [Repository der Gramps Web API](https://github.com/gramps-project/gramps-web-api) und klicke auf „fork“
2. Klone dein geforktes Repository mit Git auf deinen lokalen Rechner
3. Öffne das geklonte Repository in Visual Studio Code. Wähle bei entsprechender Aufforderung „Reopen in Container“ aus oder öffne manuell die Befehlspalette (Strg+Umschalt+P oder Cmd+Umschalt+P) und wähle „Dev Containers: Rebuild and Reopen in Container“ aus.
4. Warte, bis der Dev-Container erstellt und gestartet wurde. Dies kann einige Minuten dauern, insbesondere beim ersten Mal.

    **Nach erfolgreichem Erstellen des Dev-Containers wird der folgende Befehl zurückgegeben:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    So erstellst du den Container in Visual Studio Code neu:

    - Wenn du dich im Container befindest, verwende den Befehl „Rebuild in container“ aus der Befehlspalette.

    - Wenn du dich in der Ordneransicht befindest (d. h. nicht im Container), verwende den Befehl „Rebuild and Reopen in Container“ aus der Befehlspalette.
    :::

## Aufgaben

Wenn du nur den Backend-Code änderst, musst du nicht unbedingt einen Webserver starten – für Unit-Tests wird ein Flask-Testclient verwendet, mit dem sich Anfragen an die API simulieren lassen, ohne dass ein laufender Server erforderlich ist.

Das Ausführen eines Servers ist jedoch nützlich, wenn du

- deine Änderungen mit echten HTTP-Anfragen ausprobieren möchtest (siehe [manuelle Abfragen](../queries/)),
- die Auswirkungen von Änderungen auf die gesamte Gramps-Web-Anwendung anzeigen möchtest oder
- gleichzeitig Änderungen am Frontend vornehmen möchtest (siehe [Einrichtung der Frontend-Entwicklung](../../frontend/setup/)).

Das Ausführen des Servers wird im Dev-Container durch vordefinierte Aufgaben vereinfacht. Du kannst diese Aufgaben über die Befehlspalette (Strg+Umschalt+P oder Cmd+Umschalt+P) ausführen, indem du „Tasks: Run Task“ und anschließend eine der folgenden Optionen auswählst:
- „Serve Web API“ – startet den Flask-Entwicklungsserver auf Port 5555 mit aktivierter Debug-Protokollierung
- „Start Celery worker“ – startet einen Celery-Worker zur Verarbeitung von Hintergrundaufgaben.


## Debugging

Das Debuggen kann manchmal eine Herausforderung sein, insbesondere beim Nachverfolgen komplexer Abläufe oder beim Identifizieren subtiler Probleme. Um dies zu erleichtern, kannst du sowohl eine laufende API-Instanz als auch einzelne Testfälle direkt in Visual Studio Code debuggen.

### Debuggen der Gramps Web API

So debugst du die laufende API:

1. Öffne Visual Studio Code und wechsle zur Ansicht **Run and Debug**.  
2. Wähle die Konfiguration **„Web API“** aus dem Dropdown-Menü aus.  
3. Starte das Debugging.  
4. Wenn du Anfragen an das Backend sendest (entweder manuell oder über die Gramps-Web-GUI), wird die Ausführung an allen Haltepunkten angehalten, die du im Code gesetzt hast.  
   So kannst du Variablen, den Kontrollfluss und andere Laufzeitdetails untersuchen.

### Debuggen von Testfällen

So debugst du einen bestimmten Testfall:

1. Öffne die Testdatei, die du debuggen möchtest (zum Beispiel `test_people.py`).  
2. Öffne in Visual Studio Code die Ansicht **Run and Debug**.  
3. Wähle die Konfiguration **„Current Test File“** aus.  
4. Starte das Debugging – die Ausführung wird an allen Haltepunkten angehalten, die in dieser Testdatei gesetzt wurden.  

Mit dieser Einrichtung kannst du die Testlogik schrittweise durchlaufen, Variablenwerte untersuchen und Testfehler oder unerwartete Ergebnisse besser verstehen.
