---
title: TrueNAS-opsætning
description: Sådan installerer du Gramps Web som en Docker Compose-app på TrueNAS Community Edition 25.04 eller nyere.
---

Denne vejledning forklarer, hvordan du opsætter Gramps Web på TrueNAS Community Edition 25.04.

:::caution
Denne vejledning er beregnet til TrueNAS Community Edition 25.04 eller nyere, som introducerede et nyt app-system baseret på Docker Compose. Den gælder ikke for tidligere versioner af TrueNAS.
:::

## Forudsætninger

- TrueNAS Community Edition 25.04 eller nyere
- Grundlæggende kendskab til TrueNAS' webgrænseflade
- Et datasæt til lagring af Gramps Web-data

## Oversigt

TrueNAS Community Edition 25.04 introducerede et nyt app-system baseret på Docker Compose, som erstatter den tidligere tilgang baseret på Helm charts. Denne vejledning fører dig gennem oprettelsen af en brugerdefineret app til Gramps Web ved hjælp af Docker Compose.

## Trin 1: Forbered lagerplads

1. Gå til **Datasets** i TrueNAS' webgrænseflade
2. Opret et nyt datasæt til Gramps Web (f.eks. `grampsweb`). Notér den fulde sti til dette datasæt, f.eks. `/mnt/storage/grampsweb`, da du får brug for den senere.

Opret undermapper til de forskellige komponenter:
- `users` - Brugerdatabase
- `database` - Gramps-databasefil(er)
- `media` - Mediefiler



## Trin 2: Opret Docker Compose-appen

1. Gå til **Apps** i TrueNAS' webgrænseflade
2. Klik på **Discover Apps**
3. Søg efter "Gramps Web", og klik på den
4. Klik på "Install"

Dette fører dig til en konfigurationsside for appen.

## Trin 3: Konfigurer appen

### Konfiguration af Gramps Web

- **Tidszone:** Indstil din lokale tidszone (f.eks. `Europe/Berlin`)
- **Redis-adgangskode:** Angiv en adgangskode til Redis. Den bruges kun internt af appen.
- **Deaktiver telemetri:** Lad dette felt være umarkeret – se [her for detaljer](../telemetry/).
- **Hemmelig nøgle:** Det er afgørende, at du angiver en stærk, unik værdi. Se [serverkonfiguration](../configuration/#existing-configuration-settings) for instruktioner i, hvordan du genererer en tilfældig nøgle.
- **Yderligere miljøvariabler:** Du skal angive alle yderligere [konfigurationsindstillinger](../configuration/) som miljøvariabler med præfikset `GRAMPSWEB_`. Gennemgå [konfigurationsdokumentationen](../configuration/) grundigt – f.eks. er det vigtigt at være opmærksom på, at booleske værdier skal angives som `true` eller `false` (alt med små bogstaver) i miljøvariabler, hvilket ofte giver problemer.

Du skal **mindst** angive `GRAMPSWEB_BASE_URL` til den URL, hvor din Gramps Web-instans vil være tilgængelig – dette er nødvendigt for at sikre korrekt funktion.

Du kan også vælge at konfigurere e-mail på dette tidspunkt, hvilket f.eks. er nødvendigt til nulstilling af adgangskoder. De relevante miljøvariabler er:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Alle konfigurationsindstillinger kan ændres senere ved at klikke på "Edit" i TrueNAS' Apps-grænseflade.


### Lagerkonfiguration

- **Users Storage**: Vælg stien til mappen `users`, som du oprettede tidligere.
- **Index Storage**: Du kan beholde standardindstillingen "ixVolume (Dataset created automatically by the system)"
- **Thumbnail Cache Storage**: Du kan beholde standardindstillingen "ixVolume (Dataset created automatically by the system)"
- **Cache Storage**: Du kan beholde standardindstillingen "ixVolume (Dataset created automatically by the system)"
- **Media Storage**: Vælg stien til mappen `media`, som du oprettede tidligere.
- **Gramps Database Storage**: Vælg stien til mappen `database`, som du oprettede tidligere.

### Ressourcekonfiguration

Vi anbefaler, at du tildeler mindst 2 CPU'er og 4096 MB RAM for at sikre problemfri drift.


## Trin 4: Få adgang til Gramps Web

Når appen er implementeret, kan du få adgang til Gramps Web ved at klikke på knappen "Web UI" i TrueNAS' Apps-grænseflade. Du bør se onboarding-guiden "Welcome to Gramps Web".

Hvis du vil give brugere adgang til din Gramps Web-grænseflade, må du **ikke** eksponere appen direkte til internettet, men i stedet fortsætte til næste trin.


## Trin 5: Konfigurer en reverse proxy

For at eksponere din Gramps Web-instans sikkert for brugere anbefales det, at du opsætter en reverse proxy. Det giver dig mulighed for at administrere SSL/TLS-certifikater og kontrollere adgangen.

Den nemmeste mulighed er at bruge den officielle TrueNAS-app Nginx Proxy Manager. Søg efter appen i TrueNAS' Apps-grænseflade, og installér den. Du kan beholde alle indstillinger med deres standardværdier, men vi anbefaler, at du angiver én ekstra miljøvariabel: `DISABLE_IPV6` med værdien `true` for at undgå potentielle IPv6-relaterede problemer.

Når den er implementeret, skal du åbne Nginx Proxy Managers webgrænseflade og oprette en ny proxyvært med følgende indstillinger:

- Scheme: `http`
- Forward Hostname / IP: værtsnavnet på din TrueNAS-server (f.eks. `truenas`)
- Forward Port: den port, der er tildelt din Gramps Web-app (se TrueNAS' Apps-grænseflade for den nøjagtige port)
- På fanen "SSL" skal du markere "Force SSL"
- Under "SSL Certificates" skal du vælge "Add SSL Certificate" > "Let's Encrypt" for at oprette et nyt Let's Encrypt-certifikat til dit domæne.

Se [dokumentationen til Nginx Proxy Manager](https://nginxproxymanager.com/guide/) for flere oplysninger om konfiguration af din router og anskaffelse af SSL-certifikater.
