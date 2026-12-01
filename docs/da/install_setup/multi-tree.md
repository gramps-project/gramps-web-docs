---
title: Opsætning til hosting af flere træer
description: Sådan hoster du flere separate slægtstræer på én Gramps Web-server, og hvordan du føjer træer og brugere til dem.
---

Som standard tillader Gramps Web kun adgang til én enkelt slægtstrædatabase (&ldquo;tree&rdquo;), der er angivet i konfigurationsfilen.

Fra og med version 0.7.0 af Gramps Web API-backenden er det dog også muligt at levere flere træer fra én enkelt installation. Hver bruger er dog (i øjeblikket) knyttet til ét enkelt træ, så denne opsætning er ikke egnet til deling af træer mellem brugere, men til hosting af flere isolerede Gramps Web-instanser.

## Aktivér understøttelse af flere træer

For at aktivere understøttelse af flere træer skal konfigurationsindstillingen `TREE` sættes til en enkelt stjerne `*`, f.eks. i en konfigurationsfil:

```python
TREE = "*"
```

Dette gør alle træer i serverens Gramps-databasemappe tilgængelige (forudsat tilstrækkelige brugertilladelser). Træets ID er navnet på undermappen. Du kan angive eksisterende træer (navne og ID'er) med kommandoen

```bash
python -m gramps_webapi --config /app/config/config.cfg tree list
```

Derudover bør du sætte konfigurationsindstillingen `MEDIA_PREFIX_TREE` til `True` for at sikre, at mediefiler gemmes i separate undermapper. Ellers kan brugere få adgang til mediefiler, der tilhører et træ, de ikke har tilladelse til at få adgang til!

## Føj en brugerkonto til et bestemt træ

Hvis du vil føje en bruger til et bestemt træ, skal du blot føje kommandolinjeindstillingen `--tree TREEID` til kommandoen til tilføjelse af en bruger. Du kan også sende en POST-anmodning til endpointet `/users/` med egenskaben `tree` angivet i JSON-nyttelasten.

Brugernavne skal være entydige på tværs af *alle* træer. E-mailadresser behøver ikke at være entydige (siden Gramps Web API 3.22), så den samme person kan f.eks. have konti i flere træer ved hjælp af én enkelt e-mailadresse.

## Opret et nyt træ

Hvis du vil oprette et nyt træ, anbefales det at sende en POST-anmodning til endpointet `/trees/` i stedet for at bruge Gramps CLI. Dette bruger et UUIDv4 som træ-ID, hvilket giver øget sikkerhed, da navnet ikke kan gættes. Nyoprettede træer bruger den databasebackend, der er angivet i konfigurationsindstillingen `NEW_DB_BACKEND`: SQLite (standard) eller SharedPostgreSQL. Se [Brug af en PostgreSQL-database](../postgres/) for flere oplysninger.


## Godkend

For at godkende (hente et token) er kun brugernavn og adgangskode nødvendige, ligesom i tilstanden med ét træ, da træ-ID'et er kendt for hver bruger, så det er ikke nødvendigt at angive det.


## Migrér eksisterende mediefiler

Hvis du vil migrere en eksisterende Gramps Web-instans til understøttelse af flere træer og bruger lokale mediefiler, kan du blot flytte dem til en undermappe af den oprindelige placering med træ-ID'et som navn.

Hvis du bruger mediefiler, der er hostet på S3, kan du bruge scriptet i mappen `scripts` i arkivet `gramps-web-api`:

```bash
python scripts/s3_rename.py BUCKET_NAME TREE_ID
```

Dette forudsætter, at de relevante adgangsnøgler allerede er angivet som miljøvariabler.


## Migrér eksisterende brugerdatabase

Hvis du vil aktivere understøttelse af flere træer og genbruge eksisterende brugere, skal du knytte dem til et bestemt træ. Du kan bruge følgende kommando, der er angivet til dette formål:

```bash
python -m gramps_webapi --config /app/config/config.cfg user fill-tree TREE_ID
```


## Tilpas frontend

Registreringssiden, der er tilgængelig fra login-siden, fungerer ikke i en opsætning med flere træer, da der skal angives et træ ved registreringen. Det anbefales derfor at sætte `hideRegisterLink` til `true` i [frontendkonfigurationen](../frontend-config/).
