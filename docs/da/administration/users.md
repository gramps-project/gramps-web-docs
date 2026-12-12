---
title: Administrer brugere
description: Sådan får ejere af slægtstræer vist, tilføjet, redigeret, slettet og eksporteret brugerkonti samt angivet deres roller og tilladelser til AI-chat i Gramps Web.
---

Brugeradministrationsgrænsefladen er tilgængelig via **Indstillinger > Administrer brugere** (brugerikonet i den øverste applinje). Den er kun tilgængelig for brugere med rollen Ejer eller Administrator.

## Brugerroller

Se [Brugersystem](../../install_setup/users/) for en fuldstændig beskrivelse af de tilgængelige brugerroller og deres tilladelser. Den primære forskel mellem gæster og medlemmer er, at gæster ikke kan se [private poster](../../user-guide/privacy/), så vælg rollen i sammenhæng med, hvad du markerer som privat.

## Vis og filtrer brugere

Siden til administration af brugere viser en tabel med alle registrerede brugerkonti med følgende kolonner:

- **Brugernavn** – login-navnet
- **Fulde navn** – det viste navn
- **E-mail** – brugerens e-mailadresse
- **Rolle** – den tildelte rolle (Gæst, Medlem, Bidragyder, Redaktør, Ejer eller Administrator)
- **Kontokilde** – enten "Adgangskode" (lokal konto) eller navnet på en ekstern identitetsudbyder (f.eks. ved brug af OIDC)

Brug søgefeltet og rullemenuen for roller øverst i tabellen til at filtrere listen. Klik på knappen til at rydde filtre for at nulstille alle filtre.

## Rediger en bruger

Klik på ikonet for redigering (blyant) på en vilkårlig række for at åbne redigeringsdialogen. Du kan ændre brugerens:

- Fulde navn
- E-mailadresse
- Rolle

Dette er den primære måde at **aktivere en ny selvregistreret bruger** på: Skift rollen fra *deaktiveret* til en aktiv rolle (f.eks. Medlem eller Redaktør).

Redigeringsdialogen kan også knytte kontoen til den person i slægtstræet, som bruger den (Gramps Web API 3.27 eller nyere). Hvis brugeren ikke har valgt en [Hjemmeperson](../../user-guide/first-login/) på en enhed, bruges den tilknyttede person. Brugere kan se tilknytningen i deres indstillinger, men kan ikke ændre den. I en opsætning med flere slægtstræer kan kun brugere af dit eget slægtstræ knyttes.

Hvis linket i en velkomst-e-mail (se [nedenfor](#add-a-user-manually)) er udløbet, sender **Send velkomst-e-mail** i redigeringsdialogen en ny.

E-mailadresser behøver ikke at være entydige (siden Gramps Web API 3.22), så flere konti kan dele den samme adresse.

Deaktivering af en bruger eller ændring af dennes adgangskode afslutter alle brugerens sessioner inden for 15 minutter.

:::note
Ejere kan ikke redigere, ændre adgangskoden for eller slette brugere med en højere rolle, f.eks. webstedsadministratoren. Brugere med samme rolle, f.eks. to ejere af et slægtstræ, kan administrere hinanden.
:::

## Tilføj en bruger manuelt

Klik på ikonet **tilføj bruger** (tilføj person) over tabellen for at oprette en ny brugerkonto direkte uden at kræve selvregistrering. Udfyld brugernavn, fulde navn, e-mailadresse, adgangskode og rolle i dialogen, og klik på **Gem**.

Hvis serveren kan [sende e-mails](../../install_setup/configuration/) og kører Gramps Web API 3.27 eller nyere, kan du i stedet lade brugeren vælge adgangskoden: Når **Send velkomst-e-mail** er markeret, modtager brugeren en e-mail med et link til at vælge den.

## Flet to brugere

Hvis en person har to konti – f.eks. én fra selvregistrering og én fra single sign-on – kan en webstedsadministrator flette dem med **Flet ind i…** i redigeringsdialogen for den konto, der skal fjernes (Gramps Web API 3.26 eller nyere). Denne konto slettes, og dens loginmetoder og redigeringshistorik flyttes til den konto, du beholder.

## Slet en bruger

Klik på ikonet for sletning (papirkurv) på en vilkårlig række, og bekræft dialogen. Denne handling kan ikke fortrydes.

:::note
For at forhindre, at et slægtstræ bliver efterladt uden nogen, der kan administrere det, kan du ikke sænke din egen rolle til under Ejer eller slette din egen konto, hvis du er den eneste Ejer eller Administrator af slægtstræet. Forfrem først en anden bruger til Ejer. En administrator kan stadig ændre eller fjerne den sidste ejer af en anden brugers slægtstræ, da administratoren kan udnævne en ny.
:::

## Eksportér og importér brugerkonti

Disse knapper er nyttige, når du [flytter til en anden Gramps Web-instans](../export/).

- **Eksportér brugeroplysninger** (downloadikon) – downloader en JSON-fil, der indeholder alle brugerkonti (uden adgangskoder, da adgangskoder gemmes i krypteret form).
- **Importér brugerkonti** (ikonet til at tilføje gruppe) – uploader en tidligere eksporteret JSON-fil for at oprette brugerkonti samlet. Alle importerede brugere skal angive en ny adgangskode via linket "Glemt adgangskode", da adgangskoder ikke kan overføres.

## Registreringslink (kun opsætning med flere slægtstræer)

I en opsætning med flere slægtstræer vises registreringslinket for nye brugere øverst på siden til administration af brugere. Du kan kopiere dette link og dele det med personer, du vil invitere til at registrere en konto på dit slægtstræ.

:::note
I en opsætning med ét slægtstræ findes der et generisk link til "Registrer" på login-siden; registreringslinket pr. slægtstræ er kun nødvendigt i installationer med flere slægtstræer.
:::

## Tilladelser til AI-chat

Hvis AI-chat er blevet aktiveret på serveren, giver en rullemenu øverst på siden dig mulighed for at styre, hvilke brugerroller der må bruge chatfunktionen:

- Alle (inklusive gæster)
- Medlem og derover
- Bidragyder og derover
- Redaktør og derover
- Kun ejere og administratorer
- Ingen (deaktivér chat for alle brugere)
