---
title: Få hjælp
description: Hvor du kan stille spørgsmål om Gramps Web, hvordan du får bedre svar fra AI-assistenter, hvordan du rapporterer problemer, og hvordan du foreslår nye funktioner.
---

Hvis du støder på problemer eller har brug for hjælp til Gramps Web, kan du vælge en af følgende muligheder.

<a class="gw-button" href="https://gramps.discourse.group/c/gramps-web/">Forum</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web-api/issues">Problemer med backend</a>
<a class="gw-button" href="https://github.com/gramps-project/gramps-web/issues">Problemer med frontend</a>

Se nedenfor for vejledning om, hvor du bør starte.

## Stille spørgsmål

Det officielle Gramps Discourse-forum har en [separat kategori for Gramps Web](https://gramps.discourse.group/c/gramps-web/). Brug den til at stille de spørgsmål, du måtte have om Gramps Web, for eksempel

- Spørgsmål om brugen af Gramps Web
- Spørgsmål om konfigurationen af Gramps Web
- Fejlfinding ved en implementering af Gramps Web
- Idéer til forbedringer af Gramps Web
- ...

## Spørge en AI-assistent

Hvis [AI-assistenten](../../user-guide/chat/) er aktiveret i din Gramps Web, kan du spørge den direkte, hvordan du gør noget i Gramps Web: Den læser denne dokumentation for at besvare sådanne spørgsmål (Gramps Web API 3.27+).

Generelle AI-assistenter som ChatGPT eller Claude ved ofte kun lidt om Gramps Web.
For at få bedre svar kan du give assistenten linket [https://www.grampsweb.org/llms.txt](https://www.grampsweb.org/llms.txt) sammen med dit spørgsmål: Det indeholder en liste over alle sider i denne dokumentation, så assistenten kan læse dem, den har brug for.
Svarene kan stadig være forkerte, så kontrollér dem i forhold til dokumentationen.

## Rapportere problemer

Hvis du støder på et problem, som du mener er en fejl i Gramps Web, skal du rapportere det via GitHub.

Der er to separate GitHub-repositorier til den kode, der bruges i Gramps Web: ét til brugergrænsefladen (&ldquo;frontend&rdquo;) og ét til serverkoden (&ldquo;backend&rdquo;):

- [Problemer med frontend](https://github.com/gramps-project/gramps-web/issues)
- [Problemer med backend](https://github.com/gramps-project/gramps-web-api/issues)


Hvis du er usikker på, hvor du skal oprette en sag, skal du ikke bekymre dig, men blot vælge et af de to &ndash; vedligeholderne kan overføre sagen, hvis det er nødvendigt.

Uanset hvad skal du altid medtage følgende oplysninger i din rapport:

- Detaljer om din opsætning (f.eks. en docker-compose-fil med følsomme værdier fjernet, eller om du bruger en hostet version som Grampshub eller et forudkonfigureret image som DigitalOcean)
- Versionsoplysninger. For at finde dem skal du gå til fanen "System information" på siden Indstillinger i Gramps Web og kopiere/indsætte værdierne i boksen, som burde se nogenlunde sådan ud:

```
Gramps 5.1.6
Gramps Web API 1.5.1
Gramps.js 24.1.0
locale: en
multi-tree: false
task queue: true
```

## Foreslå forbedringer

Hvis du har generelle idéer eller ønsker at diskutere fremtidige forbedringer, er du velkommen til at starte en diskussion i [forummet](https://gramps.discourse.group/c/gramps-web/). Du kan også overveje at tjekke siderne med sager (se links ovenfor) for at se, om en bestemt funktion allerede er planlagt eller under udvikling.

For specifikke forbedringer med et begrænset omfang er du velkommen til direkte at oprette en sag med et funktionsønske i det relevante Github-repositorium for frontend eller backend.
