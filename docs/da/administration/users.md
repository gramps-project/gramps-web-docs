---
title: Administrer brugere
description: Sådan ser, tilføjer, redigerer, sletter og eksporterer ejere af slægtstræer brugerkonti og angiver deres roller og tilladelser til AI-chat i Gramps Web.
---

Brugeradministrationsgrænsefladen er tilgængelig via **Indstillinger > Administrer brugere** (brugerikonet i den øverste appbjælke). Den er kun tilgængelig for brugere med rollen Ejer eller Administrator.

## Brugerroller

Se [Brugersystem](../../install_setup/users/) for en komplet beskrivelse af de tilgængelige brugerroller og deres tilladelser. Den primære forskel mellem gæster og medlemmer er, at gæster ikke kan se [private oplysninger](../../user-guide/privacy/), så vælg rollen sammen med det, du markerer som privat.

## Se og filtrer brugere

Konti, der endnu ikke kan logge ind, vises separat under **Afventende konti**: *ubekræftede* brugere har ikke bekræftet deres e-mailadresse, og *deaktiverede* brugere venter på, at du [giver dem en rolle](#edit-a-user). Sektionen vises kun, når der findes sådanne konti, og filtrene under den gælder ikke for den.

**Tilknyttede loginmetoder** viser de eksterne udbydere (se [OIDC-godkendelse](../../install_setup/oidc/)), som en bruger har tilknyttet. Det fortæller ikke, om brugeren også kan logge ind med en adgangskode.

## Rediger en bruger

Klik på redigeringsikonet (blyanten) på en vilkårlig række for at åbne redigeringsdialogen. Du kan ændre brugerens:

- Fulde navn
- E-mailadresse
- Rolle

Dette er den primære måde at **aktivere en ny selvregistreret bruger** på: ændr rollen fra *deaktiveret* til en hvilken som helst aktiv rolle (f.eks. Medlem eller Redaktør).

Redigeringsdialogen kan også knytte kontoen til den person i træet, der bruger den (Gramps Web API 3.27 eller nyere). Hvis brugeren ikke har valgt en [Hjemmeperson](../../user-guide/first-login/) på en enhed, bruges den tilknyttede person. Brugere kan se tilknytningen i deres indstillinger, men ikke ændre den. I en opsætning med flere træer kan kun brugere af dit eget træ knyttes til en person.

Hvis linket i en velkomst-e-mail (se [nedenfor](#add-a-user-manually)) er udløbet, sender **Send velkomst-e-mail** i redigeringsdialogen et nyt.

E-mailadresser behøver ikke at være unikke (siden Gramps Web API 3.22), så flere konti kan dele den samme adresse.

Deaktivering af en bruger eller ændring af dennes adgangskode afslutter alle brugerens sessioner inden for 15 minutter.

:::note
Ejere kan ikke redigere, ændre adgangskoden for eller slette brugere med en højere rolle, f.eks. webstedsadministratoren. Brugere med samme rolle, f.eks. to ejere af et træ, kan administrere hinanden.
:::

## Tilføj en bruger manuelt

Klik på **Tilføj en ny bruger** for at oprette en konto uden at kræve selvregistrering.

Hvis serveren kan [sende e-mails](../../install_setup/configuration/) og kører Gramps Web API 3.27 eller nyere, kan du i stedet lade brugeren vælge adgangskoden: Når **Send velkomst-e-mail** er markeret, modtager brugeren en e-mail med et link til at vælge den.

## Flet to brugere

Hvis en person har to konti – f.eks. én fra selvregistrering og én fra single sign-on – kan en webstedsadministrator flette dem med **Flet med…** i redigeringsdialogen for den konto, der skal fjernes (Gramps Web API 3.26 eller nyere). Kontoen slettes, og dens loginmetoder og redigeringshistorik flyttes til den konto, du beholder.

## Slet en bruger

Klik på sletteikonet (papirkurven) på en vilkårlig række, og bekræft dialogen. Denne handling kan ikke fortrydes.

:::note
For at forhindre, at et træ efterlades uden nogen, der kan administrere det, kan du ikke sænke din egen rolle til under Ejer eller slette din egen konto, hvis du er den eneste Ejer eller Administrator af træet. Forfrem først en anden bruger til Ejer. En administrator kan stadig ændre eller fjerne den sidste ejer af en anden brugers træ, eftersom vedkommende kan udnævne en ny.
:::

## Eksportér og importér brugerkonti

Disse knapper er nyttige, når du [flytter til en anden Gramps Web-instans](../export/).

- **Eksportér** – downloader en JSON-fil, der indeholder alle brugerkonti (uden adgangskoder, eftersom adgangskoder gemmes i krypteret form).
- **Importér** – uploader en tidligere eksporteret JSON-fil for at oprette brugerkonti samlet. Alle importerede brugere skal angive en ny adgangskode via linket "Glemt adgangskode", eftersom adgangskoder ikke kan overføres.

## Registreringslink (kun opsætning med flere træer)

I en opsætning med flere træer findes registreringslinket for nye brugere i sektionen **Registrering** øverst på siden til administration af brugere. Du kan kopiere dette link og dele det med personer, du vil invitere til at registrere en konto på dit træ. Sektionen er skjult, mens registrering er deaktiveret for træet.

:::note
I en opsætning med ét træ findes der et generisk link til "Registrer" på login-siden; registreringslinket for det enkelte træ er kun nødvendigt i installationer med flere træer.
:::

## Tilladelser til AI-chat

Hvis AI-chat er aktiveret på serveren, kan du i sektionen **Assistent** øverst på siden styre, hvilke brugerroller der må bruge chatfunktionen:

- Alle (inklusive gæster)
- Medlem og derover
- Bidragyder og derover
- Redaktør og derover
- Kun ejere og administratorer
- Ingen (deaktivér chat for alle brugere)
