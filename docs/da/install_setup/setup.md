---
title: Installation / opsætning af Gramps Web
description: 'Sådan vælger du, hvordan du får Gramps Web: selvhosting på din egen hardware eller i skyen eller tilmelding til en hostet instans.'
---

Dette afsnit omhandler installation og opsætning af Gramps Web samt andre muligheder for at komme i gang.

## Kom godt i gang med Gramps Web

Gramps Web er en webapp, der kører på en server og tilgås via webbrowseren. Den er beregnet til at være tilgængelig for godkendte brugere via internettet.

Hvis du vil bruge Gramps Web til dine slægtsforskningsdata, skal du vælge en af følgende muligheder:

1. Selvhosting på din egen hardware
2. Selvhosting i skyen
3. Tilmelding til en hostet instans

Mens den første mulighed giver dig maksimal fleksibilitet og kontrol, kan den også være teknisk udfordrende.

:::tip
Et af de vigtigste principper i Gramps Web er at give brugerne kontrol over deres egne data til enhver tid, så det er enkelt at migrere data fra én instans til en anden. Du behøver ikke bekymre dig om at blive låst fast, efter at du har valgt en af mulighederne!
:::

## Selvhosting på din egen hardware

Den mest bekvemme måde at selvhoste Gramps Web på er via Docker Compose. Vi leverer også Docker-images til ARM-arkitekturen, så du kan køre Gramps Web på en Raspberry Pi i din kælder.

Se [Implementering med Docker](../deployment/) for opsætningsinstruktioner.


## Selvhosting i skyen

Installation af Gramps Web kan være mere udfordrende end andre enkle webapplikationer og er ikke kompatibel med almindelige udbydere af "shared hosting". Du kan tilmelde dig en virtuel server og installere Gramps Web [manuelt](../deployment/).

En enklere mulighed er at bruge et forudinstalleret cloud-image. Et eksempel er vores [DigitalOcean-app med installation med ét klik](../digital_ocean/).

## Tilmelding til en hostet instans

En hostet Gramps Web er den nemmeste måde at komme i gang med Gramps Web på, eftersom der ikke kræves nogen installation eller konfiguration.

Her er en liste over dedikerede hostingudbydere til Gramps Web (Gramps' open source-fællesskab påtager sig ikke ansvar for deres tjenester):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), leveret af en af de vigtigste bidragydere til Gramps Web

Hvis du bruger en hostet mulighed til Gramps Web, kan du springe resten af dette afsnit over og gå direkte til afsnittet [Administration](../../administration/admin/).
