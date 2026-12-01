---
title: Opsætning af frontend-udvikling
description: Sådan opsætter du et udviklingsmiljø til Gramps Web-frontend'en og kører dens udviklingsserver.
---

Denne side beskriver de nødvendige trin for at komme i gang med frontend-udvikling. 

## Forudsætninger

Den anbefalede opsætning til udvikling bruger Visual Studio Code med devcontainers. Denne tilgang opretter et forudkonfigureret udviklingsmiljø med alle de værktøjer, du har brug for.

Se [Opsætning af backend-udvikling](../../backend/setup/#prerequisites) for de nødvendige forudsætninger.

## Kom godt i gang

1. Åbn [Gramps Web-frontendens repository](https://github.com/gramps-project/gramps-web), og klik på "fork"
2. Klon dit forgrenede repository til din lokale maskine ved hjælp af Git
3. Åbn det klonede repository i Visual Studio Code. Når du bliver bedt om det, skal du vælge "Reopen in Container" eller manuelt åbne kommandopaletten (Ctrl+Shift+P eller Cmd+Shift+P) og vælge "Dev Containers: Rebuild and Reopen in Container".
4. Vent på, at devcontaineren bliver bygget og startet. Det kan tage et par minutter, især første gang.


## Kør frontend-udviklingsserveren

For at køre frontend-udviklingsserveren og få vist effekten af dine ændringer i browseren kan du bruge de foruddefinerede opgaver i devcontaineren.

For at dette kan fungere, skal du først starte en instans af [Gramps Web API-backenden](../../backend/setup/#tasks). Den nemmeste måde at gøre dette på er at bruge backend-devcontaineren og [køre opgaven "Serve Web API"](../../backend/setup/#tasks) i et separat VS Code-vindue.

Når backenden kører, kan du køre frontend-udviklingsserveren ved at vælge "Tasks: Run Task" fra kommandopaletten (Ctrl+Shift+P eller Cmd+Shift+P) og derefter vælge "Serve Gramps Web frontend".

Dette starter frontend-udviklingsserveren på port 8001, som du kan få adgang til i din browser på `http://localhost:8001`. Browseren genindlæses automatisk, når du foretager ændringer i frontend-koden, så du kan se effekten af dine ændringer med det samme.
