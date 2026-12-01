---
title: Brugersystem
description: Hvilke tilladelser hver brugerrolle i Gramps Web har, og hvordan serveradministratorer administrerer brugere på kommandolinjen.
---

Gramps Web er ikke beregnet til at være eksponeret på internettet for offentlig adgang, men kun for godkendte brugere. Brugerkonti kan oprettes af webstedsejeren via kommandolinjen eller webgrænsefladen eller gennem selvregistrering og efterfølgende godkendelse af webstedsejeren.

## Brugerroller

Følgende brugerroller er i øjeblikket defineret.

Role | Role ID | Permissions
-----|---------|------------
Gæst | 0 | Se ikke-private objekter
Medlem | 1 | Gæst + se private objekter
Bidragyder* | 2 | Medlem + tilføje objekter
Redaktør | 3 | Bidragyder + redigere og slette objekter
Ejer | 4 | Redaktør + administrere brugere
Administrator | 5 | Ejer + redigere andre træer i en opsætning med flere træer

Om en post er privat, angives for hver post, se [Private poster](../../user-guide/privacy/). Intet er privat som standard, heller ikke nulevende personer.

\* Bemærk, at rollen "Bidragyder" i øjeblikket kun er delvist understøttet; familieobjekter kan f.eks. ikke tilføjes, da de indebærer en ændring af de underliggende Gramps-personobjekter for familiemedlemmerne. Det anbefales at bruge de andre roller, når det er muligt.

## Konfiguration af, hvem der kan bruge AI-chat

Hvis du har [konfigureret AI-chat](../chat/), vises der her en mulighed for at vælge, hvilke brugergrupper der må bruge chatfunktionen.

## Administration af brugere

Der er to måder at administrere brugere på:

- Med ejertilladelser ved hjælp af webgrænsefladen
- På kommandolinjen på serveren

Den ejerkonto, der kræves for at få adgang til webappen første gang, kan tilføjes i onboarding-guiden, som automatisk startes, når du åbner Gramps Web med en tom brugerdatabase.

### Administration af brugere på kommandolinjen

Når du bruger [Docker Compose](../deployment/), er den grundlæggende kommando

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

`COMMAND` kan være `add`, `set-password` eller `delete`. Brug `--help` for `[ARGS]` for at få vist syntaksen og de mulige konfigurationsindstillinger.

`set-password NAME` angiver en ny adgangskode for en eksisterende bruger uden at kræve den gamle, f.eks. når ingen længere kan logge ind, og e-mail ikke er konfigureret til nulstilling af adgangskoder (Gramps Web API 3.26+). Der bliver bedt om adgangskoden to gange, uden at den vises, så adgangskoden ikke ender i shell-historikken. Alle brugerens sessioner afsluttes.

### Godkendelse af selvregistrerede brugere

Når en bruger selv registrerer sig, får vedkommende ikke øjeblikkelig adgang. Der sendes en e-mail til træets ejer om den nye brugerregistrering, og brugeren får tilsendt en e-mailanmodning om at bekræfte sin e-mailadresse. Når e-mailadressen er bekræftet, ændres brugerens rolle fra `unconfirmed` til `disabled`. Mens brugerkontoen har en af disse to roller, kan brugeren ikke logge ind. Træets ejer skal gennemgå brugerens anmodning og tildele brugeren en passende rolle, før vedkommende får lov til at logge ind.
