---
title: 'Gramps Web-udvikling: oversigt'
description: Oversigt over de to komponenter i Gramps Web – Python-backenden Gramps Web API og JavaScript-frontendenden – samt hvordan de versionsstyres.
---

Gramps Web er en webapplikation, der består af to komponenter, som udvikles separat:

- **Gramps Web API** er en RESTful API skrevet i Python og baseret på Flask. Kildekoden hostes på [github.com/gramps-project/gramps-web-api](https://github.com/gramps-project/gramps-web-api/). Den administrerer databaseadgang og genealogiske funktioner direkte ved hjælp af Python-biblioteket Gramps. Den fungerer som backend for Gramps Web. Se [Backend](../backend/) for udviklingsdokumentation.
- **Gramps Web Frontend** er en JavaScript-webapplikation, der fungerer som frontend for Gramps Web. Kildekoden hostes på [github.com/gramps-project/gramps-web](https://github.com/gramps-project/gramps-web/). Se [Frontend](../frontend/) for udviklingsdokumentation.

En bemærkning om versionsstyring: Gramps Web API og Gramps Web-frontendenden versionsstyres uafhængigt af hinanden. På nuværende tidspunkt har "Gramps Web" &ndash; den samlede applikation &ndash; ikke et separat versionsnummer. Begge projekter følger [SemVer](https://semver.org/).

Hvis du ikke er Python- eller JavaScript-udvikler, men stadig gerne vil bidrage til Gramps Web, kan du se [Bidrag](../../contribute/contribute/).


Translated document in Danish:
