---
title: Synkroniser Gramps Web og Gramps Desktop
description: 'Sådan holder du Gramps Desktop og Gramps Web synkroniseret med Gramps Web Sync-tilføjelsen: installation, brug og fejlfinding.'
---

*Gramps Web Sync* er en tilføjelse til Gramps, der synkroniserer Gramps-databasen på din computer med Gramps Web, inklusive mediefiler. Ændringer foretaget på den ene side overføres til den anden, så du kan arbejde lokalt og på nettet med det samme slægtstræ.

Som alle synkroniseringsværktøjer er dette ikke en sikkerhedskopi: Hvis du sletter noget på den ene side, slettes det også på den anden side. Sørg for regelmæssige sikkerhedskopier af dit slægtstræ i Gramps XML-format.

## Installation

Tilføjelsen kræver Gramps 6.0, der kører på Python 3.10 eller nyere. Den er tilgængelig i Gramps Desktop og kan installeres [på den sædvanlige måde](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Denne dokumentation beskriver den nyeste version af tilføjelsen; brug Gramps' tilføjelsesadministrator til at opdatere den, hvis det er nødvendigt.

Din computer og din server skal køre den samme version af Gramps. Versionen har formen `MAJOR.MINOR.PATCH`, og `MAJOR` og `MINOR` skal stemme overens. Se [Få hjælp](../../help/help/) for at finde ud af, hvilken Gramps-version din server kører.

### Serverkrav

Tilføjelsen kontrollerer to ting på din server, så snart den opretter forbindelse, før noget downloades, og stopper med en meddelelse, hvis et af kravene ikke er opfyldt:

- **Gramps Web API-version 3.x.** Denne version af tilføjelsen, til Gramps 6.0, fungerer med Gramps Web API 3. En ældre server skal opdateres; en server, der kører en *nyere* større API-version, kræver en nyere version af Gramps, ikke en nyere tilføjelse, fordi hver Gramps-udgivelseslinje er knyttet til én API-version. Du kan finde din servers version under *Indstillinger ▸ Versionsoplysninger* i Gramps Web.
- **En kø til baggrundsopgaver.** Ændringer anvendes på serveren som en baggrundsopgave. Uden en opgavekø ville dette køre synkront og få timeout på ethvert reelt slægtstræ.

For at anvende ændringer på den eksterne database skal du have en konto med rollen editor, ejer eller administrator.

### Forbliv logget ind (valgfrit)

Installer `keyring` (f.eks. `sudo apt install python3-keyring` eller `sudo dnf install python3-keyring`), så tilføjelsen kan holde dig logget ind, se [Opret forbindelse](#connecting). Hvis nøgleringen ikke kan bruges, fortæller tilføjelsen dig det og fortsætter uden den – du bliver blot bedt om din adgangskode hver gang.

I Gramps **Snap**-pakken er systemets nøglering blokeret af isoleringen, indtil du forbinder grænsefladen én gang. Tilføjelsen viser denne kommando, når den registrerer situationen:

```bash
snap connect gramps:password-manager-service
```

På mange Gnome-skrivebordskonfigurationer betyder en [fejl i python keyring](https://github.com/jaraco/keyring/issues/496), at du skal oprette konfigurationsfilen `~/.config/python_keyring/keyringrc.cfg` med følgende indhold:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Brug

Tilføjelsen er tilgængelig i Gramps under *Værktøjer ▸ Behandling af slægtstræ ▸ Gramps&nbsp;Web&nbsp;Sync*. Når du har bekræftet dialogboksen, der advarer om, at fortrydelseshistorikken bliver kasseret, åbnes synkroniseringsvinduet. Ingen ændringer anvendes på dit lokale træ eller på serveren, før du udtrykkeligt bekræfter dem.

En bjælke øverst i vinduet viser navnet på det slægtstræ, du synkroniserer med, den konto og adresse, det tilhører, samt hvornår det sidst blev synkroniseret. Nederst vises versionen af tilføjelsen og serverens Web API, hvilket er nyttigt ved rapportering af et problem.

### Opret forbindelse

Hvis du har synkroniseret dette slægtstræ før og forblevet logget ind, opretter tilføjelsen forbindelse, så snart den åbnes, og går direkte til sammenligning. Ellers beder den om basis-URL'en til din Gramps Web-instans (eksempel: `https://mygrampsweb.com/`), dit brugernavn og din adgangskode.

URL'en og brugernavnet gemmes som klartekst i din Gramps-brugermappe. Hvis du lader **Forbliv logget ind** være markeret, gemmer tilføjelsen ikke din adgangskode: Den opretter et synkroniseringstoken til denne computer med navnet "Gramps Web Sync on" efterfulgt af computerens navn og gemmer det i din systemadgangskodemanager. Tokenet kan kun læse og ændre slægtstræet, ikke din konto. Du kan se og tilbagekalde det i Gramps Web under *Indstillinger ▸ Adgangstokens ▸ Skrivebordssynkronisering*, f.eks. hvis du har mistet en bærbar computer; tilføjelsen beder derefter om din adgangskode igen. Hvis du logger ind igen, erstattes denne computers tidligere token. Servere, der er ældre end Gramps Web API 3.23, har ingen synkroniseringstokens, så adgangskoden gemmes i stedet dér. Hvis du fjerner markeringen af **Forbliv logget ind**, fjernes det, der er gemt for den pågældende server. Hvis du indtaster en adresse, der begynder med `http://` i stedet for `https://`, advarer tilføjelsen dig, mens du skriver, fordi din adgangskode ville blive sendt i klartekst.

Hver server, du synkroniserer med, gemmes separat sammen med sin egen registrering af, hvornår den sidst blev synkroniseret, så du kan skifte mellem to servere uden at forstyrre nogen af dem. Hver post registrerer også, hvilket lokalt slægtstræ den sidst blev synkroniseret fra. Tilføjelsen opretter kun automatisk forbindelse, når dette stemmer overens med det træ, du har åbent; ellers viser den forbindelsesoplysningerne og venter på, at du trykker på *Opret forbindelse*.

To handlinger er tilgængelige, mens der ikke skrives noget:

- **Skift server…**, på den øverste bjælke, vender tilbage til forbindelsesoplysningerne, så du kan pege dette træ på en anden server. Den afbryder en igangværende sammenligning i stedet for at få dig til at vente på, at den bliver færdig.
- **Glem denne server**, i forbindelsesruden, fjerner den gemte adresse, det gemte brugernavn og synkroniseringstokenet eller adgangskoden sammen med registreringen af, hvornår dette træ sidst blev synkroniseret. Den næste synkronisering sammenligner derefter de to træer fra bunden. Synkroniseringstokenet forbliver gyldigt på serveren, indtil du tilbagekalder det i Gramps Web under *Indstillinger ▸ Adgangstokens ▸ Skrivebordssynkronisering*.

### Gennemse ændringerne

Tilføjelsen sammenligner de lokale og eksterne databaser og viser de handlinger, den foreslår at udføre, grupperet efter hvilken database de ændrer:

```
▾ Ændres på denne computer (7 objekter)
    ▾ Tilføj 3 objekter
        Person   John Smith        I0123
    ▾ Opdater 4 objekter
        …
▾ Ændres på serveren (5 objekter)
    …
```

Hver række navngiver objektet, så du kan se, hvem eller hvad der påvirkes, i stedet for kun at se et Gramps-id. Hvis noget vil blive slettet, viser en note over listen, hvor mange objekter der er tale om, og på hvilken side.

Tryk på **Anvend** for at udføre det, listen beskriver.

Synkroniseringsvinduet blokerer ikke resten af Gramps, så du kan fortsætte med at arbejde, mens listen er åben. Hvis du redigerer et berørt objekt imens, registrerer tilføjelsen det, når du trykker på Anvend, stopper uden at ændre noget og beder dig om at sammenligne igen.

#### Synkroniseringstilstand

Synkroniseringstilstanden vælges over listen over ændringer. Hvis du ændrer den, opbygges listen igen, fordi tilstanden bestemmer, hvad hver forskel bliver til.

- **Tovejs-synkronisering** (standard) – ændringer fra begge sider kombineres. Objekter, der er redigeret begge steder, flettes.
- **Nulstil serveren, så den matcher denne computer** – serveren bringes til at matche denne computer. Alt, der kun er ændret på serveren, kasseres.
- **Nulstil denne computer, så den matcher serveren** – denne computer bringes til at matche serveren. Alt, der kun er ændret her, kasseres.

Tilstanden **fletning**, som var tilgængelig i versioner før 1.5, er fjernet. Den adskilte sig fra tovejs-synkronisering ved kun at gendanne objekter, der var slettet på den ene side, i stedet for at overføre sletningen. Hvis du var afhængig af den, skal du bruge tovejs-synkronisering og gendanne det, du vil beholde, fra en sikkerhedskopi.

### Mediefiler

Mediefiler håndteres som en del af den samme bekræftelse, ikke som et separat trin. Hvis nogen filer skal overføres, tilbyder et afkrydsningsfelt under listen at flytte dem:

```
[x] Overfør også 12 mediefiler (4 til download, 8 til upload)
```

Fjern markeringen for at synkronisere objektændringerne uden at røre filerne.

Filer, der mangler på *begge* sider, vises separat, fordi der ikke kan gøres noget ved dem:

```
2 mediefiler mangler på begge sider og kan ikke overføres.
```

Synkronisering af mediefiler har to begrænsninger:

- Hvis en lokal fil har en anden kontrolsum end den, der er gemt i Gramps-databasen (dette kan f.eks. ske med Word-filer, der er redigeret efter at være blevet tilføjet til Gramps), mislykkes uploaden med en fejlmeddelelse.
- Værktøjet kontrollerer ikke integriteten af alle lokale filer. Hvis der findes en fil på den sti, der er gemt for medieobjektet, men den adskiller sig fra filen på serveren, registrerer værktøjet det ikke. Brug Media Verify Addon til at finde filer med forkerte kontrolsummer.

### Hvis en synkronisering mislykkes

Hvis en synkronisering mislykkes undervejs – f.eks. på grund af en afbrudt forbindelse – rapporterer tilføjelsen, hvad den allerede har anvendt, og tilbyder **Prøv igen**, som genoptager ved det trin, der mislykkedes, i stedet for at starte forfra. Den downloadede kopi af det eksterne træ bevares, så et nyt forsøg ikke downloader og sammenligner det igen.

Tekniske oplysninger om fejlen er tilgængelige bag en *Detaljer*-udvider med en knap til at kopiere dem til en fejlrapport.

## Fejlfinding

**Uventede ændringer.** Hvis tilføjelsen foreslår et alarmerende antal sletninger, skal du først kontrollere den øverste bjælke: Den viser navnet på slægtstræet på den server, du er ved at skrive til. Synkronisering af et træ med en server, der indeholder et *andet* træ, giver præcis dette symptom.

Ellers kan uventede forskelle skyldes uoverensstemmelser i en af databaserne eller ure, der ikke går ens mellem din computer og din server. Kontrollér, at begge ure er indstillet korrekt (tidszonen er ligegyldig, da værktøjet bruger Unix-tidsstempler), og kør værktøjet til kontrol og reparation på din lokale database. Som sidste udvej kan du eksportere din lokale database til Gramps XML og importere den igen i en ny, tom database. Dette er en tabsfri handling, men sikrer, at alle data gemmes konsekvent.

**Fejl i mediefiler.** En mislykket upload skyldes ofte en uoverensstemmelse mellem kontrolsummen for filen på disken og kontrolsummen i den lokale Gramps-database. Dette sker med redigerbare filer som kontordokumenter, der er redigeret uden for Gramps. Brug Gramps Media Verify Addon til at rette kontrolsummerne.

**Tilladelsesfejl.** Kontrollér rollen for din Gramps Web-brugerkonto: Kun editorer, ejere og administratorer kan anvende ændringer på den eksterne database.

### Bed om hjælp

Hvis intet af ovenstående hjælper, kan du spørge fællesskabet ved at skrive i [Gramps-forummets kategori for Gramps Web](https://gramps.discourse.group/c/gramps-web/28). Oplys venligst:

- versionen af Gramps Web Sync-tilføjelsen, som vises nederst i synkroniseringsvinduet ved siden af serverens Web API-version (og brug venligst den senest udgivne version)
- versionen af Gramps Desktop, du bruger
- versionsoplysningerne for Gramps Web, som findes under *Indstillinger ▸ Versionsoplysninger*
- eventuelle oplysninger om din Gramps Web-installation (selvhostet, Grampshub, ...)
- outputtet fra dine Gramps Web-serverlogfiler, hvis du har adgang til dem (ved brug af Docker: `docker compose logs --tail 100 grampsweb` og `docker compose logs --tail 100 grampsweb-celery`)

Hvis du bliver bedt om en fejlfindingslog, skal du starte Gramps [fra kommandolinjen](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) med fejlfindingslogning aktiveret og genskabe problemet:

```bash
gramps --debug grampswebsync
```

## Baggrund: sådan fungerer tilføjelsen

Tilføjelsen er beregnet til at holde en lokal Gramps-database synkroniseret med en ekstern Gramps Web-database, så både lokale og eksterne ændringer er mulige (samarbejdsbaseret redigering).

Den er **ikke egnet**

- til at synkronisere med en database, der ikke er en direkte afledning (begyndende med en databasekopi eller Gramps XML-eksport/import) af den lokale database,
- til at flette to databaser med et stort antal ændringer på begge sider, som kræver manuel opmærksomhed under fletningen. Brug det fremragende [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) til dette formål.

Funktionsprincipperne er enkle:

- Den sammenligner de lokale og eksterne databaser.
- Hvis der er forskelle, kontrollerer den tidsstemplet for det senest identiske objekt; lad os kalde det **t**.
- Hvis der findes et objekt i den ene database, men ikke i den anden, og det er ændret senere end **t**, synkroniseres det til begge (antages at være et nyt objekt).
- Hvis et objekt, der sidst blev ændret før **t**, mangler i den ene database, slettes det i begge (antages at være et slettet objekt).
- Hvis et objekt er forskelligt, men kun er ændret efter **t** i den ene database, synkroniseres det til den anden (antages at være et ændret objekt).
- Hvis et objekt er forskelligt, men er ændret efter **t** i begge databaser, flettes de (antages at være en modstridende ændring).

Tidspunktet for den seneste vellykkede synkronisering registreres også separat for hver server og bruges som **t**, når det er nyere end det nyeste identiske objekt.

Denne algoritme er enkel og robust, da den ikke kræver sporing af synkroniseringshistorikken. Den fungerer dog bedst, når du *synkroniserer ofte*.
