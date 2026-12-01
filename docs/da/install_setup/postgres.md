---
title: Brug af en PostgreSQL-database
description: Sådan gemmer du Gramps Web-slægtstræer, brugerdatabasen og søgeindekset i PostgreSQL i stedet for SQLite.
---

Som standard gemmer Gramps Web hvert slægtstræ i sin egen SQLite-databasefil. Det kræver ingen ekstra tjeneste, sikkerhedskopier er så enkle som at kopiere filer, og det fungerer godt for de fleste installationer, herunder installationer, der [hoster flere træer](../multi-tree/).

Alternativt kan slægtstræer hostes på en PostgreSQL-server ved hjælp af SharedPostgreSQL-tilføjelsen, som holder alle træer i en enkelt database. Det kan være en fordel, hvis du allerede kører en PostgreSQL-server og vil administrere sikkerhedskopier og overvågning dér, eller hvis du forventer, at mange brugere redigerer samtidig. PostgreSQL kan også hoste [brugerdatabasen](#using-a-postgresql-database-for-the-user-database) og [søgeindekset](#using-a-postgresql-database-for-the-search-index), uafhængigt af hvor slægtstræerne er gemt.

:::caution[PostgreSQL-tilføjelse udfases]
Den ældre PostgreSQL-tilføjelse, som gemmer ét slægtstræ pr. database, er udfaset siden Gramps Web API 3.24 og vil ikke længere blive understøttet i Gramps Web API 4.0, fordi den ikke er kompatibel med hosting af flere træer, hvilket bliver standard i den version. Hvis du bruger den, kan du se [Flytning af et træ fra PostgreSQL-tilføjelsen til SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Konfiguration af PostgreSQL-serveren

Den nemmeste mulighed er at køre PostgreSQL-serveren i en container på den samme Docker-vært som Gramps Web ved hjælp af Docker Compose.

Gramps kræver, at der er installeret locales på PostgreSQL-serveren, så objekter kan sorteres korrekt på forskellige sprog, og standard-PostgreSQL-images indeholder ingen. Imaget [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) tilføjer dem. For at bruge det skal du tilføje følgende sektion til din `docker-compose.yml`:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
og også tilføje `postgres_data:` som nøgle under sektionen `volumes:` i denne YAML-fil. Imaget indeholder to databaser, hver med sin egen bruger og adgangskode: `gramps` til genealogiske data og `grampswebuser` til Gramps Web-brugerdatabasen.

Hvis du i stedet bruger din egen PostgreSQL-server, skal du oprette en database med navnet `gramps`, som den konfigurerede bruger kan oprette tabeller i, og sørge for, at de locales, dine brugere har brug for, er installeret.

## Konfiguration af Gramps Web

Nye slægtstræer oprettes i SharedPostgreSQL-databasen, når Gramps Web kører i [multi-tree-tilstand](../multi-tree/), og konfigurationsindstillingen `NEW_DB_BACKEND` er sat til `sharedpostgresql`. Med Docker Compose-opsætningen ovenfor skal du tilføje følgende under nøglen `environment:` for tjenesten `grampsweb` i `docker-compose.yml`:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Se [Konfiguration](../configuration/) for en beskrivelse af alle disse indstillinger. Bemærk, at vært og port gemmes sammen med hvert træ, når det oprettes, så ændringer af dem senere kun påvirker nye træer.

## Oprettelse af et træ og import af data

Hvis du vil oprette et nyt træ, skal du sende en POST-anmodning til endpointet `/trees/` som beskrevet i [Opsætning til hosting af flere træer](../multi-tree/#create-a-new-tree). Svaret indeholder ID'et for det nye træ, som du skal bruge til at [oprette træejerens konto](../../administration/owner/#multi-tree-setup-create-tree-owner-account).

Når træejeren er logget ind, kan vedkommende [importere](../../administration/import/) et eksisterende slægtstræ, f.eks. en Gramps XML-fil, der er eksporteret fra Gramps Desktop, via webgrænsefladen.

## Brug af en PostgreSQL-database til brugerdatabasen

Brugerdatabasen er normalt en SQLite-fil, uanset hvor slægtstræerne hostes. Hvis du vil bruge PostgreSQL i stedet, skal du indstille konfigurationsindstillingen `USER_DB_URI` til en PostgreSQL-database-URL. Med `gramps-postgres`-imaget ovenfor skal du bruge dets `grampswebuser`-database:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Brug af en PostgreSQL-database til søgeindekset

Søgeindekset gemmes også i SQLite som standard. Hvis du vil bruge PostgreSQL i stedet, skal du indstille konfigurationsindstillingen `SEARCH_INDEX_DB_URI` til en PostgreSQL-database-URL. Med `gramps-postgres`-imaget ovenfor kan du bruge dets `gramps`-database, uanset om dine slægtstræer også hostes dér:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

Søgeindekset kræver PostgreSQL 12 eller nyere.

## Flytning af et træ fra PostgreSQL-tilføjelsen til SharedPostgreSQL

Ældre installationer kan hoste deres slægtstræ med PostgreSQL-tilføjelsen, som gemmer ét træ pr. database og er udfaset. Hvis du vil finde ud af, hvilken tilføjelse et træ bruger, skal du se på filen `database.txt` i træets undermappe i Gramps-databasemappen: den indeholder `postgresql` for den udfasede PostgreSQL-tilføjelse og `sharedpostgresql` for SharedPostgreSQL.

Hvis du vil flytte et træ fra PostgreSQL-tilføjelsen til SharedPostgreSQL i den samme installation og bevare dine brugerkonti og mediefiler:

1. [Eksportér dit slægtstræ](../../administration/export/#export-the-family-tree-as-gramps-xml) som en Gramps XML-fil (`.gramps`) ved hjælp af en konto, der kan se private poster.
2. Skift din konfiguration som beskrevet i [Konfiguration af Gramps Web](#configuring-gramps-web). Du kan fortsætte med at bruge din eksisterende `gramps-postgres`-container.
3. [Opret et nyt træ](../multi-tree/#create-a-new-tree), og notér dets træ-ID.
4. Tildel dine eksisterende brugerkonti til det nye træ som beskrevet i [Migrering af en eksisterende brugerdatabase](../multi-tree/#migrate-existing-user-database).
5. Flyt dine mediefiler til den placering, der forventes for det nye træ, som beskrevet i [Migrering af eksisterende mediefiler](../multi-tree/#migrate-existing-media-files).
6. Log ind, og [importér](../../administration/import/) Gramps XML-filen i det nye træ.

Behold Gramps XML-filen, indtil du har kontrolleret, at det nye træ er komplet.

Hvis du i stedet flytter til en separat Gramps Web-installation, skal du følge trinnene i [Flytning til en anden Gramps Web-instans](../../administration/export/#move-to-a-different-gramps-web-instance).

## Problemer

Hvis der opstår problemer, skal du overvåge logoutputtet fra Gramps Web og PostgreSQL-serveren. Hvis du bruger Docker, gøres dette med

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Hvis du har mistanke om et problem med Gramps Web (eller dokumentationen), kan du oprette en issue [på Github](https://github.com/gramps-project/gramps-web-api/issues).
