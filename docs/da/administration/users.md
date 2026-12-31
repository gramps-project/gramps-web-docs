---
title: Administrer brugere
description: Sådan inviterer, viser, redigerer, sletter og eksporterer ejere af slægtstræer brugerkonti og angiver deres roller og tilladelser til AI-chat i Gramps Web.
---

Brugeradministrationsgrænsefladen er tilgængelig via **Indstillinger > Administrer brugere** (brugerikonet i den øverste applinje). Den er kun tilgængelig for brugere med rollen Ejer eller Administrator.

## Brugerroller

Se [Brugersystem](../../install_setup/users/) for en fuldstændig beskrivelse af de tilgængelige brugerroller og deres tilladelser. Den vigtigste forskel mellem gæster og medlemmer er, at gæster ikke kan se [private poster](../../user-guide/privacy/), så vælg rollen sammen med det, du markerer som privat.

## Vis og filtrer brugere

Konti, der endnu ikke kan logge ind, vises separat under **Afventende konti**: *ubekræftede* brugere har ikke bekræftet deres e-mailadresse, og *deaktiverede* brugere venter på, at du [giver dem en rolle](#edit-a-user). Sektionen vises kun, når der findes sådanne konti, og filtrene under den gælder ikke for den.

**Tilknyttede loginmetoder** viser de eksterne udbydere (se [OIDC-godkendelse](../../install_setup/oidc/)), som en bruger har knyttet til sin konto. Det fortæller ikke, om brugeren også kan logge ind med en adgangskode.

## Inviter brugere

Hvis du vil invitere nogen, skal du klikke på **Tilføj en ny bruger**, vælge deres rolle og lade **Send velkomstmail** være markeret. De får en e-mail med et link til at vælge deres adgangskode og kan derefter logge ind med det samme. E-mailen er på det sprog, du bruger Gramps Web på.

Hvis personen findes i dit træ, skal du vælge vedkommende i den samme dialog (Gramps Web API 3.27 eller nyere). Personen bliver automatisk brugerens [startperson](../../user-guide/first-login/), så relationer og diagrammer tager udgangspunkt i vedkommende fra den første login. Brugeren kan stadig vælge en anden startperson på hver enhed.

Linket i e-mailen virker én gang og udløber efter syv dage, medmindre serveren er [konfigureret](../../install_setup/configuration/#optional-settings) anderledes. Hvis du vil sende et nyt, skal du vælge **Send velkomstmail** i ⋮-menuen på brugerens række.

Hvis du ikke kan se **Send velkomstmail**, når du tilføjer en bruger, er der to mulige årsager:

- Serveren er ikke konfigureret til at [sende e-mails](../../install_setup/configuration/), eller den kører en Gramps Web API, der er ældre end 3.27. I begge tilfælde skal du selv angive en adgangskode til den nye bruger og give den videre.
- Serveren tillader kun [single sign-on](../../install_setup/oidc/), så der er ingen adgangskode at vælge.

### Lad folk registrere sig selv

Folk kan også [registrere sig](../../user-guide/registration/) selv, men kan først logge ind, når du har [givet dem en rolle](#edit-a-user). De får ikke besked, når du gør det.

I en opsætning med flere træer skal de bruge linket fra sektionen **Registrering** øverst på siden. Den er skjult, mens registrering er deaktiveret for træet. I en opsætning med ét træ har login-siden et registreringslink, medmindre serveradministratoren har deaktiveret registrering.

## Rediger en bruger

Klik på redigeringsikonet (blyanten) på en vilkårlig række for at åbne redigeringsdialogen. Du kan ændre brugerens:

- Fulde navn
- E-mailadresse
- Rolle

Dette er den primære måde at **aktivere en ny selvregistreret bruger** på: Skift vedkommendes rolle fra *deaktiveret* til en aktiv rolle (f.eks. Medlem eller Redaktør).

Du kan også vælge, hvilken person i træet brugeren er, eller ændre personen (Gramps Web API 3.27 eller nyere). Personen er vedkommendes [startperson](../../user-guide/first-login/), indtil brugeren vælger en anden. Brugere kan se denne person i deres indstillinger, men ikke ændre den. I en opsætning med flere træer kan du kun gøre dette for brugere i dit eget træ.

E-mailadresser behøver ikke være unikke (siden Gramps Web API 3.22), så flere konti kan dele den samme adresse.

Deaktivering af en bruger eller ændring af vedkommendes adgangskode afslutter alle brugerens sessioner inden for 15 minutter.

:::note
Ejere kan ikke redigere, ændre adgangskoden for eller slette brugere med en højere rolle, f.eks. webstedsadministratoren. Brugere med samme rolle, f.eks. to ejere af et træ, kan administrere hinanden.
:::

## Flet to brugere

Hvis nogen har to konti – f.eks. én fra selvregistrering og én fra single sign-on – kan en webstedsadministrator flette dem med **Flet ind i…** i ⋮-menuen for den konto, der skal fjernes (Gramps Web API 3.26 eller nyere). Denne konto slettes, og dens loginmetoder og redigeringshistorik flyttes til den konto, du beholder.

## Slet en bruger

Vælg **Slet bruger** i ⋮-menuen på brugerens række, og bekræft dialogen. Denne handling kan ikke fortrydes.

:::note
For at forhindre, at et træ efterlades uden nogen, der kan administrere det, kan du ikke sænke din egen rolle til under Ejer eller slette din egen konto, hvis du er den eneste Ejer eller Administrator af træet. Forfrem først en anden bruger til Ejer. En administrator kan stadig ændre eller fjerne den sidste ejer af en anden brugers træ, da administratoren kan udpege en ny.
:::

## Eksportér og importér brugerkonti

Disse knapper er nyttige, når du [migrerer til en anden Gramps Web-instans](../export/).

- **Eksportér** – downloader en JSON-fil, der indeholder alle brugerkonti (uden adgangskoder, da adgangskoder gemmes i krypteret form).
- **Importér** – uploader en tidligere eksporteret JSON-fil for at oprette brugerkonti samlet. Alle importerede brugere skal angive en ny adgangskode via linket "Glemt adgangskode", da adgangskoder ikke kan overføres.

## Tilladelser til AI-chat

Hvis AI-chat er aktiveret på serveren, kan sektionen **Assistent** øverst på siden bruges til at styre, hvilke brugerroller der må bruge chatfunktionen:

- Alle (inklusive gæster)
- Medlem og højere
- Bidragyder og højere
- Redaktør og højere
- Kun ejere og administratorer
- Ingen (deaktiver chat for alle brugere)
