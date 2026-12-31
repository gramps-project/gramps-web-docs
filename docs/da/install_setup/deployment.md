---
title: Implementering af Gramps Web med Docker
description: Trinvis vejledning til selvhosting af Gramps Web på din egen server med Docker Compose.
---

Den mest praktiske mulighed for at hoste Gramps Web på din egen server (eller virtuelle server) er med Docker Compose.

Vi antager, at Docker og Docker Compose allerede er installeret på dit system. Du kan bruge Windows, Mac OS eller Linux som værtssystem. De understøttede arkitekturer omfatter ikke kun x86-64 (desktopsystemer), men også ARM-systemer såsom en Raspberry Pi, der kan fungere som en billig, men tilstrækkeligt kraftfuld webserver.

:::note
Du behøver ikke installere Gramps på serveren, da det er inkluderet i Docker-imaget.
:::

## Trin 1: Docker-konfiguration

Opret en ny fil på serveren med navnet `docker-compose.yml`, og indsæt følgende indhold: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Dette opretter seks navngivne volumes for at sikre, at alle relevante data bevares ved genstart af containeren.

:::note
Hvis du tilpasser denne fil eller bruger en anden containerplatform, skal du beholde alle tre tjenester: webserveren, Celery-workerprocessen og Redis (eller Valkey).
Workerprocessen kører langvarige opgaver såsom import, søgeindeksering og rapporter og har brug for den samme konfiguration og de samme volumes som webserveren.
Det understøttes ikke at køre kun webservercontaineren i produktion, og hvis du indstiller `CELERY_CONFIG` uden en kørende workerproces, forbliver opgaver fastlåst i køen.
:::

Indstil `GRAMPSWEB_BASE_URL` til den adresse, som Gramps Web skal kunne nås på, f.eks. `https://gramps.mydomain.com`. Den bruges til at opbygge links i e-mails, f.eks. til nulstilling af adgangskoder. Hvis du vil sende e-mails, skal du også tilføje de e-mailindstillinger, der er beskrevet i [konfigurationen](../configuration/).

:::caution
Ovenstående gør API'et tilgængeligt på port 80 på værtsmaskinen **uden SSL/TLS-beskyttelse**. Du kan bruge dette til lokal test, men du må ikke eksponere det direkte mod internettet, da det er fuldstændig usikkert!
:::

## Trin 2: Sikr adgangen med SSL/TLS

Web-API'et **skal** udbydes til det offentlige internet via HTTPS. Der er flere muligheder, f.eks.

- Brug af Docker-hosting, der automatisk inkluderer SSL/TLS
- Brug af en omvendt Nginx-proxy med et Let's Encrypt-certifikat

Se [Docker med Let's Encrypt](../lets_encrypt/) for oplysninger om, hvordan du konfigurerer sidstnævnte.

Hvis du planlægger kun at bruge Gramps Web på dit lokale netværk, kan du springe dette trin over.

## Trin 3: Start serveren

Kør

```
docker compose up -d
```

Ved første kørsel viser appen en guide til førstegangsopsætning, som giver dig mulighed for at

- Oprette en konto til ejeren (administratorbrugeren)
- Importere et slægtstræ i Gramps XML-format (`.gramps`)

## Trin 4: Upload mediefiler

Der er flere muligheder for at uploade mediefiler.

- Når du bruger filer, der er gemt på den samme server som Gramps Web, kan du montere en mappe i Docker-containeren i stedet for at bruge et navngivet volume, dvs. `/home/server_user/gramps_media/:/app/media`i stedet for `gramps_media:/app/media`, og uploade dine mediefiler dertil.
- Når du bruger mediefiler [hostet på S3](../s3/), kan du bruge S3 Media Uploader Addon
- Den formentlig mest praktiske mulighed er at bruge [Gramps Web Sync](../../administration/sync/).
