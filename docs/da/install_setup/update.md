---
title: Opdater Gramps Web
description: Sådan opdaterer du en Docker Compose-baseret Gramps Web-installation til den nyeste version.
---

Hvis du bruger en af installationsmetoderne, der er baseret på Docker Compose, er det nemt at opdatere Gramps Web til den nyeste version. Kør følgende kommandoer i den mappe, hvor din `docker-compose.yml` er placeret

```bash
docker compose pull
docker compose up -d
```

Ved mindre versionsspring for [Gramps Web API](https://github.com/gramps-project/gramps-web-api) er dette alt, hvad der er nødvendigt. Følg dog [udgivelsesnoterne til Gramps Web API](https://github.com/gramps-project/gramps-web-api/releases), da der kan være ændringer, der ikke er bagudkompatible, og som kræver yderligere opmærksomhed eller konfigurationsændringer.

Bemærk, at standard-Docker-imaget `grampsweb:latest` altid kombinerer den nyeste version af API'et med den nyeste version af frontend'en. Hvis du vil opgradere de to komponenter separat – hvilket er muligt – kræves der en mere omfattende opsætning end den, der er beskrevet her.
