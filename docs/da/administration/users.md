---
title: Administrer brugere
description: Sådan får du som træejer vist, tilføjer, redigerer, sletter og eksporterer brugerkonti samt angiver deres roller og tilladelser til AI-chat i Gramps Web.
---

Brugeradministrationsgrænsefladen er tilgængelig via **Indstillinger > Administrer brugere** (brugerikonet i den øverste applinje). Den er kun tilgængelig for brugere med rollen Ejer eller Administrator.

## Brugerroller

Se [Brugersystem](../../install_setup/users/) for en fuldstændig beskrivelse af de tilgængelige brugerroller og deres tilladelser. Den vigtigste forskel mellem gæster og medlemmer er, at gæster ikke kan se [private poster](../../user-guide/privacy/), så vælg rollen i sammenhæng med, hvad du markerer som privat.

## Vis og filtrer brugere

Siden til administration af brugere viser en tabel med alle registrerede brugerkonti og følgende kolonner:

- **Brugernavn** – login-navnet
- **Fulde navn** – det viste navn
- **E-mail** – brugerens e-mailadresse
- **Rolle** – den tildelte rolle (Gæst, Medlem, Bidragyder, Redaktør, Ejer eller Administrator)
- **Kontokilde** – enten "Adgangskode" (lokal konto) eller navnet på en ekstern identitetsudbyder (f.eks. ved brug af OIDC)

Brug søgefeltet og rullemenuen for roller øverst i tabellen til at filtrere listen. Klik på knappen til at rydde filtre for at nulstille alle filtre.

## Rediger en bruger

Klik på ikonet til redigering (blyanten) på en vilkårlig række for at åbne redigeringsdialogen. Du kan ændre brugerens:

- Fulde navn
- E-mailadresse
- Rolle

Dette er den primære måde at **aktivere en ny selvregistreret bruger** på: ændr rollen fra *deaktiveret* til en aktiv rolle (f.eks. Medlem eller Redaktør).

E-mailadresser behøver ikke at være unikke (siden Gramps Web API 3.22), så flere konti kan dele den samme adresse.

Deaktivering af en bruger eller ændring af dennes adgangskode afslutter alle brugerens sessioner inden for 15 minutter.

:::note
Ejere kan ikke redigere, ændre adgangskoden for eller slette brugere med en højere rolle, f.eks. webstedsadministratoren. Brugere med samme rolle, f.eks. to ejere af et træ, kan administrere hinanden.
:::

## Tilføj en bruger manuelt

Klik på ikonet **tilføj bruger** (person-med-plus) over tabellen for at oprette en ny brugerkonto direkte uden at kræve selvregistrering. Udfyld brugernavn, fulde navn, e-mailadresse, adgangskode og rolle i dialogen, og klik på **Gem**.

## Slet en bruger

Klik på ikonet til sletning (papirkurven) på en vilkårlig række, og bekræft dialogen. Denne handling kan ikke fortrydes.

:::note
For at forhindre, at et træ efterlades uden nogen, der kan administrere det, kan du ikke sænke din egen rolle til under Ejer eller slette din egen konto, hvis du er den eneste Ejer eller Administrator af træet. Forfrem først en anden bruger til Ejer. En administrator kan stadig ændre eller fjerne den sidste ejer af en anden brugers træ, da administratoren kan udpege en ny.
:::

## Eksportér og importér brugerkonti

Disse knapper er nyttige, når [du migrerer til en anden Gramps Web-instans](../export/).

- **Eksportér brugeroplysninger** (downloadikon) – downloader en JSON-fil, der indeholder alle brugerkonti (uden adgangskoder, da adgangskoder gemmes i krypteret form).
- **Importér brugerkonti** (gruppe-med-plus-ikon) – uploader en tidligere eksporteret JSON-fil for at oprette brugerkonti samlet. Alle importerede brugere skal angive en ny adgangskode via linket "Glemt adgangskode", da adgangskoder ikke kan overføres.

## Registreringslink (kun opsætning med flere træer)

I en opsætning med flere træer vises registreringslinket for nye brugere øverst på siden til administration af brugere. Du kan kopiere dette link og dele det med personer, du vil invitere til at registrere en konto på dit træ.

:::note
I en opsætning med ét træ findes der et generisk "Registrer"-link på login-siden; det træspecifikke registreringslink er kun nødvendigt i installationer med flere træer.
:::

## Tilladelser til AI-chat

Hvis AI-chat er blevet aktiveret på serveren, kan du med en rullemenu øverst på siden styre, hvilke brugerroller der har tilladelse til at bruge chatfunktionen:

- Alle (inklusive gæster)
- Medlem og derover
- Bidragyder og derover
- Redaktør og derover
- Kun ejere og administratorer
- Ingen (deaktivér chat for alle brugere)
