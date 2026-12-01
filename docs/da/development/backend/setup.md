---
title: Opsætning af backendudvikling
description: Sådan opsætter du et udviklingsmiljø til Gramps Web API med Docker, VS Code og udviklingscontainere, samt hvordan du kører opgaver og foretager fejlfinding.
---

Denne side indeholder en liste over de trin, der kræves for at begynde at udvikle [Gramps Web API](https://github.com/gramps-project/gramps-web-api/), backend’en (serverkomponenten) i Gramps Web.


## Forudsætninger

Den anbefalede opsætning til udvikling bruger Visual Studio Code med udviklingscontainere. Denne tilgang opretter et forudkonfigureret udviklingsmiljø med alle de værktøjer, du har brug for. For at komme i gang skal du bruge følgende:

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/) med [Dev Containers-udvidelsen](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) installeret
- [Git](https://git-scm.com)

Du kan bruge Linux, macOS eller Windows som dit operativsystem.


## Kom godt i gang

1. Åbn [Gramps Web API-lageret](https://github.com/gramps-project/gramps-web-api), og klik på "fork"
2. Klon dit forkede lager til din lokale maskine ved hjælp af Git
3. Åbn det klonede lager i Visual Studio Code. Når du bliver bedt om det, skal du vælge "Reopen in Container" eller åbne kommandopaletten manuelt (Ctrl+Shift+P eller Cmd+Shift+P) og vælge "Dev Containers: Rebuild and Reopen in Container".
4. Vent på, at udviklingscontaineren bygges og startes. Det kan tage nogle minutter, især første gang.

    **Når bygningen af udviklingscontaineren er gennemført, returnerer kommandoen:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Sådan genopbygger du containeren i Visual Studio Code:

    - Hvis du er i containeren, skal du bruge paletkommandoen "Rebuild in container".

    - Hvis du er i mappevisningen (dvs. ikke i containeren), skal du bruge paletkommandoen "Rebuild and Reopen in Container".
    :::

## Opgaver

Hvis du kun ændrer backendkoden, behøver du ikke nødvendigvis starte en webserver – enhedstest bruger en Flask-testklient, som gør det muligt at simulere forespørgsler til API’et uden en kørende server.

Det kan dog være nyttigt at køre en server, hvis du

- vil afprøve dine ændringer med ægte HTTP-forespørgsler (se [manuelle forespørgsler](../queries/)), 
- vil se en forhåndsvisning af ændringernes indvirkning på hele Gramps Web-applikationen, eller
- også vil foretage samtidige ændringer i frontend’en (se [opsætning af frontendudvikling](../../frontend/setup/)).

Det er forenklet at køre serveren i udviklingscontaineren ved hjælp af foruddefinerede opgaver. Du kan køre disse opgaver fra kommandopaletten (Ctrl+Shift+P eller Cmd+Shift+P) ved at vælge "Tasks: Run Task" og derefter vælge en af følgende:
- "Serve Web API" – starter Flask-udviklingsserveren på port 5555 med fejlsøgningslogning aktiveret
- "Start Celery worker" – starter en Celery-worker til behandling af baggrundsopgaver.


## Fejlfinding

Fejlfinding kan nogle gange være udfordrende, især når du forsøger at spore kompleks adfærd eller identificere vanskelige problemer. For at gøre dette lettere kan du foretage fejlfinding af både en kørende API-instans og individuelle testcases direkte i Visual Studio Code.

### Fejlfinding af Gramps Web API

Sådan foretager du fejlfinding af det kørende API:

1. Åbn Visual Studio Code, og gå til visningen **Run and Debug**.  
2. Vælg konfigurationen **"Web API"** på rullelisten.  
3. Start fejlfindingen.  
4. Når du sender forespørgsler til backend’en (enten manuelt eller via Gramps Web GUI), sættes udførelsen på pause ved eventuelle breakpoints, du har angivet i koden.  
   Dette giver dig mulighed for at undersøge variabler, kontrolflow og andre detaljer under kørsel.

### Fejlfinding af testcases

Sådan foretager du fejlfinding af en specifik testcase:

1. Åbn den testfil, du vil foretage fejlfinding af (f.eks. `test_people.py`).  
2. Åbn visningen **Run and Debug** i Visual Studio Code.  
3. Vælg konfigurationen **"Current Test File"**.  
4. Start fejlfindingen – udførelsen stopper ved eventuelle breakpoints, der er angivet i testfilen.  

Denne opsætning giver dig mulighed for at gå gennem testlogikken trin for trin, undersøge variabelværdier og bedre forstå testfejl eller uventede resultater.
