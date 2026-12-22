---
title: Installation / opsætning af Gramps Web
description: 'Sådan vælger du en måde at få Gramps Web på: tilmelding til en hostet instans eller selvhosting på din egen hardware eller i skyen.'
---

Dette afsnit omhandler installation og opsætning af Gramps Web samt andre muligheder for at komme i gang.

## Kom godt i gang med Gramps Web

Gramps Web er en webapp, der kører på en server og tilgås via webbrowseren. Den er beregnet til at være tilgængelig for godkendte brugere via internettet.

Hvis du vil bruge Gramps Web til dine slægtsforskningsdata, skal du vælge en af følgende muligheder:

| Mulighed | Teknisk opsætning | Hvem det passer til |
|--------|-----------------|--------------|
| [Tilmeld dig en hostet instans](#sign-up-for-a-hosted-instance) | Ingen | Alle, der vil i gang med det samme uden at køre en server |
| [Selvhosting i skyen](#self-host-in-the-cloud) | Noget | Brugere, der vil have deres egen server, men ikke deres egen hardware |
| [Selvhosting på din egen hardware](#self-host-on-your-own-hardware) | Mest | Brugere, der er fortrolige med Docker, og som ønsker maksimal fleksibilitet og kontrol |

Alle muligheder kører den samme open source-software – der findes ingen betalingsudgave.

:::tip
Et af de vigtigste principper i Gramps Web er at give brugerne kontrol over deres egne data til enhver tid, så det er enkelt at migrere data fra én instans til en anden. Du behøver ikke bekymre dig om at blive låst fast, efter du har valgt en af mulighederne!
:::

## Tilmeld dig en hostet instans

En hostet Gramps Web-instans er den nemmeste måde at komme i gang med Gramps Web på, eftersom ingen installation eller konfiguration er nødvendig.
Udbyderen kører serveren, installerer opdateringer og tager sikkerhedskopier; du behøver kun en webbrowser.

Hostede Gramps Web-instanser tilbydes af [Grampshub](https://www.grampshub.com), en betalt hostingtjeneste, der drives af David Straub, hovedudvikleren af Gramps Web.
Grampshub finansierer dele af projektets infrastruktur og bidrager til dets udvikling; se [Sådan understøtter Grampshub Gramps Web](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
Gramps' open source-fællesskab påtager sig ikke ansvaret for tjenesterne.

Hvis du bruger en hostet mulighed til Gramps Web, kan du springe resten af dette afsnit over og gå direkte til afsnittet [Administration](../../administration/admin/).

## Selvhosting i skyen

Den enkleste måde at køre Gramps Web på din egen cloudserver er at bruge et forudinstalleret cloudimage, f.eks. vores [DigitalOcean 1-klik-app](../digital_ocean/).
Den opsætter serveren for dig, men du er ansvarlig for opdateringer og sikkerhedskopier.

Alternativt kan du leje en virtuel server og installere Gramps Web med Docker Compose som beskrevet i [Implementering med Docker](../deployment/).

:::note
Gramps Web kører på sin egen server og er ikke kompatibel med almindelige tilbud om “shared hosting” til websteder.
:::

## Selvhosting på din egen hardware

Gramps Web kører på enhver computer, der kan køre Docker, herunder en Raspberry Pi i din kælder, eftersom vi også leverer Docker-images til ARM-arkitekturen.
Du installerer det med Docker Compose og sørger selv for opdateringer, sikkerhedskopier og at gøre det tilgængeligt fra internettet.

Se [Implementering med Docker](../deployment/) for instruktioner i opsætningen.
