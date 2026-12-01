---
title: Gramps Web aktualisieren
description: So aktualisierst du eine auf Docker Compose basierende Gramps-Web-Installation auf die neueste Version.
---

Wenn du eine der auf Docker Compose basierenden Installationsmethoden verwendest, ist die Aktualisierung von Gramps Web auf die neueste Version einfach. Führe in dem Ordner, in dem sich deine `docker-compose.yml` befindet, die folgenden Befehle aus:

```bash
docker compose pull
docker compose up -d
```

Bei kleineren Versionssprüngen der [Gramps Web API](https://github.com/gramps-project/gramps-web-api) ist dies alles, was erforderlich ist. Lies jedoch unbedingt die [Versionshinweise der Gramps Web API](https://github.com/gramps-project/gramps-web-api/releases), da es zu inkompatiblen Änderungen kommen kann, die zusätzliche Aufmerksamkeit oder Änderungen an der Konfiguration erfordern.

Beachte, dass das standardmäßige Docker-Image `grampsweb:latest` immer die neueste Version der API mit der neuesten Version des Frontends kombiniert. Wenn du die beiden Komponenten separat aktualisieren möchtest – was möglich ist –, ist eine aufwendigere Einrichtung als die hier beschriebene erforderlich.
