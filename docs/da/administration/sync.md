---
title: Synkroniser Gramps Web og Gramps Desktop
description: 'Sådan holder du Gramps Desktop og Gramps Web synkroniseret med tilføjelsen Gramps Web Sync: installation, brug og fejlfinding.'
---

*Gramps Web Sync* er en tilføjelse til Gramps, der synkroniserer Gramps-databasen på din computer med Gramps Web, inklusive mediefiler. Ændringer på begge sider overføres til den anden, så du kan arbejde lokalt og på nettet med det samme familietræ.

Som alle synkroniseringsværktøjer er det ikke en sikkerhedskopi: Hvis du sletter noget på den ene side, slettes det også på den anden side. Sørg for regelmæssigt at sikkerhedskopiere dit familietræ i Gramps XML-format.

## Installation

Tilføjelsen kræver Gramps 6.0, der kører på Python 3.10 eller nyere. Den er tilgængelig i Gramps Desktop og kan installeres [på den sædvanlige måde](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Denne dokumentation beskriver den nyeste version af tilføjelsen; brug Gramps' tilføjelsesstyring til at opdatere den, hvis det er nødvendigt.

Din computer og din server skal køre den samme version af Gramps. Versionen har formen `MAJOR.MINOR.PATCH`, og `MAJOR` og `MINOR` skal stemme overens. Se [Få hjælp](../../help/help/) for at finde ud af, hvilken Gramps-version din server kører.

### Serverkrav

Tilføjelsen kontrollerer to ting på din server, så snart den opretter forbindelse, før noget downloades, og stopper med en meddelelse, hvis et af kravene ikke er opfyldt:

- **Gramps Web API-version 3.x.** Denne version af tilføjelsen til Gramps 6.0 fungerer med Gramps Web API 3. En ældre server skal opdateres; en server, der kører en *nyere* større API-version, kræver en nyere version af Gramps, ikke en nyere tilføjelse, fordi hver Gramps-udgivelseslinje hører sammen med én API-version. Du kan finde din servers version under *Indstillinger ▸ Systemoplysninger* i Gramps Web.
- **En kø til baggrundsopgaver.** Ændringer anvendes på serveren som en baggrundsopgave. Uden en opgavekø ville dette køre synkront og få timeout i ethvert reelt familietræ.

For at anvende ændringer på fjern-databasen skal du have en konto med rollen editor, ejer eller administrator.

### Forbliv logget ind (valgfrit)

Installér `keyring` (f.eks. `sudo apt install python3-keyring` eller `sudo dnf install python3-keyring`), så tilføjelsen kan holde dig logget ind; se [Opret forbindelse](#connecting). På macOS er dette ikke nødvendigt, eftersom tilføjelsen bruger macOS-nøgleringen. Hvis nøgleringen ikke kan bruges, fortæller tilføjelsen dig det og fortsætter uden den – du bliver blot bedt om din adgangskode hver gang.

I Gramps' **Snap**-pakke er systemets nøglering blokeret af indeslutningen, indtil du opretter forbindelse til grænsefladen én gang. Tilføjelsen viser denne kommando, når den registrerer situationen:

```bash
snap connect gramps:password-manager-service
```

På mange Gnome-skrivebordskonfigurationer betyder en [fejl i python keyring](https://github.com/jaraco/keyring/issues/496), at du skal oprette konfigurationsfilen `~/.config/python_keyring/keyringrc.cfg` med følgende indhold:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Brug

Tilføjelsen er tilgængelig i Gramps under *Værktøjer ▸ Behandling af familietræ ▸ Gramps&nbsp;Web&nbsp;Sync*. Når du har bekræftet dialogboksen, der advarer om, at fortrydelseshistorikken vil blive kasseret, åbnes synkroniseringsvinduet. Ingen ændringer anvendes på dit lokale træ eller på serveren, før du udtrykkeligt bekræfter dem.

En bjælke øverst i vinduet viser navnet på det familietræ, du synkroniserer med, den konto og adresse, det tilhører, samt hvornår det sidst blev synkroniseret. Nederst vises versionen af tilføjelsen og serverens Web API, hvilket er nyttigt, når du rapporterer et problem.

### Opret forbindelse

Hvis du har synkroniseret dette familietræ før og forblevet logget ind, opretter tilføjelsen forbindelse, så snart den åbnes, og går direkte til sammenligning. Ellers beder den om basis-URL'en til din Gramps Web-instans (eksempel: `https://mygrampsweb.com/`), dit brugernavn og din adgangskode.

URL'en og brugernavnet gemmes i klartekst i din Gramps-brugermappe. Hvis du lader **Forbliv logget ind** være markeret, gemmer tilføjelsen ikke din adgangskode: Den opretter et synkroniseringstoken til denne computer med navnet "Gramps Web Sync on" efterfulgt af computerens navn og gemmer det i din systemadgangskodeadministrator. Tokenet kan kun læse og ændre familietræet, ikke din konto. Du kan se og tilbagekalde det i Gramps Web under [*Brugerindstillinger ▸ Adgangstokens*](../../user-guide/settings/), f.eks. hvis en bærbar computer bliver væk; tilføjelsen beder derefter om din adgangskode igen. Når du logger ind igen, erstattes denne computers tidligere token. Servere, der er ældre end Gramps Web API 3.23, har ingen synkroniseringstokens, så adgangskoden gemmes i stedet. Hvis du fjerner markeringen i **Forbliv logget ind**, fjernes det, der er gemt for den pågældende server. Hvis du indtaster en adresse, der begynder med `http://` i stedet for `https://`, advarer tilføjelsen dig, mens du skriver, fordi din adgangskode ville blive sendt i klartekst.

Hver server, du synkroniserer med, gemmes separat sammen med sin egen registrering af, hvornår den sidst blev synkroniseret, så du kan skifte mellem to servere uden at forstyrre nogen af dem. Hver post registrerer også, hvilket lokalt familietræ den sidst blev synkroniseret fra. Tilføjelsen opretter kun automatisk forbindelse, når det stemmer overens med det træ, du har åbent; ellers viser den forbindelsesoplysningerne og venter på, at du trykker på *Opret forbindelse*.

Der er to handlinger tilgængelige, mens der ikke skrives noget:

- **Skift server…**, på den øverste bjælke, vender tilbage til forbindelsesoplysningerne, så du kan pege dette træ på en anden server. Den afbryder en igangværende sammenligning i stedet for at få dig til at vente på, at den afsluttes.
- **Glem denne server**, i forbindelsesruden, fjerner den gemte adresse, brugernavn og synkroniseringstoken eller adgangskode samt registreringen af, hvornår dette træ sidst blev synkroniseret. Den næste synkronisering sammenligner derefter de to træer fra bunden. Synkroniseringstokenet forbliver gyldigt på serveren, indtil du tilbagekalder det i Gramps Web under *Brugerindstillinger ▸ Adgangstokens*.

### Gennemgå ændringerne

Tilføjelsen sammenligner de lokale og fjern-databaser og viser de handlinger, den foreslår at udføre, grupperet efter hvilken database de ændrer:

```
▾ Ændres på denne computer (7 objekter)
    ▾ Tilføj 3 objekter
        Person   John Smith        I0123
    ▾ Opdatér 4 objekter
        …
▾ Ændres på serveren (5 objekter)
    …
```

Hver række navngiver objektet, så du kan se, hvem eller hvad der påvirkes, i stedet for kun at se et Gramps-id. Hvis noget vil blive slettet, angiver en note over listen, hvor mange objekter der er tale om, og på hvilken side.

For at se, hvorfor et objekt er angivet som en opdatering eller sammenfletning, skal du vælge det. En tabel under listen viser de felter, hvor versionen på denne computer og versionen på serveren er forskellige. Lange værdier forkortes dér; **Kopiér forskelle** kopierer dem i fuld længde, f.eks. så du kan spørge om dem i forummet.

Tryk på **Anvend** for at udføre det, listen beskriver.

Synkroniseringsvinduet blokerer ikke resten af Gramps, så du kan fortsætte med at arbejde, mens listen er åben. Hvis du redigerer et påvirket objekt imens, opdager tilføjelsen det, når du trykker på Anvend, stopper uden at ændre noget og beder dig om at sammenligne igen.

#### Synkroniseringstilstand

Synkroniseringstilstanden vælges over listen over ændringer. Når du ændrer den, opbygges listen igen, fordi tilstanden afgør, hvad hver forskel bliver til.

- **Tovejs synkronisering** (standard) – ændringer fra begge sider kombineres. Objekter, der er redigeret begge steder, flettes. Hvis forskellige objekter med samme Gramps-id blev tilføjet på begge sider, får det objekt, der blev tilføjet på denne computer, et nyt id.
- **Nulstil serveren, så den stemmer overens med denne computer** – serveren bringes til at stemme overens med denne computer. Alt, der kun er ændret på serveren, kasseres.
- **Nulstil denne computer, så den stemmer overens med serveren** – denne computer bringes til at stemme overens med serveren. Alt, der kun er ændret her, kasseres.

Tilstanden **flet**, der var tilgængelig i versioner før 1.5, er blevet fjernet. Den adskilte sig kun fra tovejs synkronisering ved at gendanne objekter, der var slettet på den ene side, i stedet for at overføre sletningen. Hvis du var afhængig af den, skal du bruge tovejs synkronisering og gendanne det, du vil beholde, fra en sikkerhedskopi.

### Mediefiler

Mediefiler håndteres som en del af den samme bekræftelse, ikke som et separat trin. Hvis filer skal overføres, tilbyder et afkrydsningsfelt under listen at flytte dem:

```
[x] Overfør også 12 mediefiler (4 skal downloades, 8 skal uploades)
```

Fjern markeringen for at synkronisere objektændringerne uden at røre filerne.

Filer, der mangler på *begge* sider, vises separat, fordi der ikke kan gøres noget ved dem:

```
2 mediefiler mangler på begge sider og kan ikke overføres.
```

Synkronisering af mediefiler har to begrænsninger:

- Hvis en lokal fil har en anden kontrolsum end den, der er gemt i Gramps-databasen (det kan f.eks. ske med Word-filer, der er redigeret efter at være blevet tilføjet i Gramps), mislykkes uploaden med en fejlmeddelelse.
- Værktøjet kontrollerer ikke integriteten af alle lokale filer. Hvis en fil findes på den sti, der er gemt for medieobjektet, men adskiller sig fra filen på serveren, vil værktøjet ikke registrere det. Brug tilføjelsen Media Verify til at finde filer med forkerte kontrolsummer.

### Hvis en synkronisering mislykkes

Hvis en synkronisering mislykkes undervejs – f.eks. på grund af en afbrudt forbindelse – rapporterer tilføjelsen, hvad den allerede har anvendt, og tilbyder **Prøv igen**, som genoptager ved det trin, der mislykkedes, i stedet for at starte forfra. Den downloadede kopi af fjerntreet bevares, så et nyt forsøg ikke downloader og sammenligner det igen.

Tekniske oplysninger om fejlen er tilgængelige bag en *Detaljer*-udvider med en knap til at kopiere dem til en fejlrapport.

## Fejlfinding

**Uventede ændringer.** Hvis tilføjelsen foreslår et alarmerende antal sletninger, skal du først kontrollere den øverste bjælke: Den angiver familietræet på den server, du er ved at skrive til. Synkronisering af et træ med en server, der indeholder et *andet* træ, giver præcis dette symptom.

Hvis mange objekter, du ikke har redigeret, vises som ændrede på begge sider, skal du [vælge ét](#reviewing-the-changes) for at se, hvad der er forskelligt. Forskellen kan være svær at få øje på andre steder, f.eks. Gramps-id'er i et andet format (`N0850` på den ene side, `N00850` på den anden) eller usynlige tegn som linjeskift. Hvis du anvender ændringerne, beholder sammenflettede objekter Gramps-id'et fra serveren.

Ellers kan forskelle, du ikke forventede, skyldes uoverensstemmelser i en af databaserne eller ure, der ikke er synkroniserede mellem din computer og din server. Kontrollér, at begge ure er indstillet korrekt (tidszonen er ligegyldig, eftersom værktøjet bruger Unix-tidsstempler), og kør værktøjet til kontrol og reparation på din lokale database. Som sidste udvej kan du eksportere din lokale database til Gramps XML og importere den igen i en ny, tom database. Dette er en tabsfri handling, men sikrer, at alle data gemmes ensartet.

**Fejl i mediefiler.** En mislykket upload skyldes ofte en uoverensstemmelse mellem kontrolsummen for filen på disken og kontrolsummen i den lokale Gramps-database, hvilket sker med redigerbare filer som kontordokumenter, der er redigeret uden for Gramps. Brug Gramps-tilføjelsen Media Verify til at rette kontrolsummerne.

**Adgangsfejl.** Kontrollér rollen for din Gramps Web-brugerkonto: Kun editorer, ejere og administratorer kan anvende ændringer på fjern-databasen.

### Bed om hjælp

Hvis intet af ovenstående hjælper, kan du spørge fællesskabet ved at skrive i [Gramps-forummets kategori for Gramps Web](https://gramps.discourse.group/c/gramps-web/28). Oplys venligst:

- versionen af tilføjelsen Gramps Web Sync, som vises nederst i synkroniseringsvinduet ved siden af serverens Web API-version (og brug venligst den senest udgivne version)
- versionen af Gramps Desktop, du bruger
- versionsoplysningerne for Gramps Web, som du finder under *Indstillinger ▸ Systemoplysninger*
- eventuelle oplysninger om din Gramps Web-installation (selvhostet, Grampshub, ...)
- outputtet fra dine Gramps Web-serverlogge, hvis du har adgang til dem (ved brug af Docker: `docker compose logs --tail 100 grampsweb` og `docker compose logs --tail 100 grampsweb-celery`)

Hvis du bliver bedt om en fejlfindingslog, skal du starte Gramps [fra kommandolinjen](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) med fejlfinding aktiveret og genskabe problemet:

```bash
gramps --debug grampswebsync
```

## Baggrund: sådan fungerer tilføjelsen

Tilføjelsen er beregnet til at holde en lokal Gramps-database synkroniseret med en fjern Gramps Web-database, så både lokale og fjernændringer er mulige (samarbejdsredigering).

Den **er ikke egnet**

- til at synkronisere med en database, der ikke er en direkte afledning (baseret på en databasekopi eller Gramps XML-eksport/import) af den lokale database,
- til at flette to databaser med et stort antal ændringer på begge sider, som kræver manuel opmærksomhed under fletningen. Brug det fremragende [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) til dette formål.

Principperne for, hvordan den fungerer, er enkle:

- Den sammenligner de lokale og fjern-databaser.
- Hvis der er forskelle, kontrollerer den tidsstemplet for det senest identiske objekt; lad os kalde det **t**.
- Hvis et objekt, der er ændret senere end **t**, findes i den ene database, men ikke i den anden, synkroniseres det til begge (antag nyt objekt).
- Hvis et objekt, der sidst blev ændret før **t**, mangler i den ene database, slettes det i begge (antag slettet objekt).
- Hvis et objekt er forskelligt, men kun er ændret efter **t** i den ene database, synkroniseres det til den anden (antag ændret objekt).
- Hvis et objekt er forskelligt, men er ændret efter **t** i begge databaser, flettes de (antag modstridende ændring).

Tidspunktet for den seneste vellykkede synkronisering registreres også separat for hver server og bruges som **t**, når det er nyere end det nyeste identiske objekt.

Denne algoritme er enkel og robust, eftersom den ikke kræver sporing af synkroniseringshistorik. Den fungerer dog bedst, når du *synkroniserer ofte*.
