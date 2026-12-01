---
title: 'November 2026: et fornyet udseende, en AI-assistent, der redigerer dit slægtstræ, og meget mere'
date: 2026-11-18
author: David Straub
description: Et fornyet udseende, en AI-assistent, der kan redigere dit slægtstræ, nemmere redigering og en server, der kun kræver en tredjedel af hukommelsen.
---

November bød på en af de største opdateringer i Gramps Webs historie.
Appen har fået et **fornyet udseende** med en ny menu og et søgefelt, **AI-assistenten kan foreslå ændringer** i dit slægtstræ, og mange daglige opgaver – redigering af begivenheder, tagging, filtrering og omarrangering – er blevet nemmere.
Bag kulisserne er serverens Docker-image **mindre end halvt så stort som før**, og en inaktiv server kræver omkring en tredjedel af hukommelsen.

Dette indlæg dækker fire funktionsudgivelser af Gramps Web, 26.11.0 til 26.11.3, samt Gramps Web API 3.25 og 3.26.

## Et fornyet udseende

![Personside med den udvidede hovedmenu, der viser slægtstræets navn, og søgning i appbjælken med resultater for "Windsor" under indtastning](/blog/gramps-web-november-2026/app-bar.png)

Hovedmenuen og den øverste appbjælke er blevet bygget om, og hele appens udseende er samtidig blevet opdateret.

- **Menuen** kan foldes sammen til en række ikoner og viser slægtstræets navn øverst.
- **Appbjælken** viser titlen på den aktuelle side.
- **Søgefeltet** i appbjælken viser resultater, mens du skriver, og kan begrænses til bestemte objekttyper. Tryk på `s` for at gå til det.
- **Klokken** åbner en menu med igangværende opgaver og de seneste meddelelser – herunder en meddelelse, når **andre brugere ændrer slægtstræet**.
- Dashboardet har en sidehovedsektion med slægtstræets navn og et velkomstbillede.

Hvis du har feedback om det nye udseende, må du meget gerne dele den i [denne forumtråd](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## AI-assistenten kan redigere dit slægtstræ

![Kort med foreslåede ændringer fra assistenten, der viser nye poster med fremhævede felter og en Anvend-knap](/blog/gramps-web-november-2026/ai-proposal.png)

Indtil nu kunne [AI-assistenten](../../../../../user-guide/chat/) kun besvare spørgsmål.
Nu kan den også foreslå ændringer.
Hvis du støder på en person i en kilde, kan du indsætte et **skærmbillede** af den i chatten og bede assistenten om at tilføje personen og en kildehenvisning.
Assistenten læser billedet, kontrollerer hvad der allerede findes i dit slægtstræ, og viser de foreslåede ændringer som et kort under svaret med en liste over hver post, den vil tilføje, redigere eller slette.
Intet gemmes, før du klikker på **Anvend**, og ændringerne kan fortrydes ligesom enhver anden redigering.

Assistenten er også blevet bedre til spørgsmål, der kræver filtrering, såsom "hvilke par havde fem eller flere børn?".

Både forslag og billeder skal aktiveres af serveradministratoren. Se [Bemærkninger til administratorer](#bemærkninger-til-administratorer) nedenfor.

## Hurtigere, mindre og bedre søgning

Serverdelen af Gramps Web er blevet gjort betydeligt slankere:

- Docker-imaget er omkring **750 MB** at downloade i stedet for 1,95 GB.
- En inaktiv server med standardindstillingerne bruger omkring **0,6 GB hukommelse** i stedet for 1,8 GB.
- **Lister** over personer og begivenheder er omkring 4–7 gange hurtigere i store slægtstræer, og filtrering tager sekunder i stedet for minutter.
- **Søgningen** er blevet bygget om fra bunden. Den er hurtigere og mere præcis – "birth" matcher ikke længere alle personer – og finder standardtyper ud fra deres navn på dit sprog, så "Taufe" finder dåb på tysk.

Dette blev muliggjort ved at fjerne semantisk søgning, en funktion, der drev den første version af AI-assistenten, men krævede mange serverressourcer.
Assistenten har ikke længere brug for den.

## Nemmere redigering

- **Træk og slip** for at ændre rækkefølgen på rækker og medier i galleriet i redigeringstilstand, med et langt tryk på touchskærme.
- En omarbejdet **datoredigering** forklarer hver datotype og registrerer ugyldige dage og måneder.
- Klik på **titlen** på en opgave, kilde, et arkiv eller et medieobjekt for at redigere det direkte i overskriften.
- Redigering af en **begivenhed** fra en person- eller familieside redigerer nu selve begivenheden med dens type, dato, beskrivelse og sted. Du bliver bedt om at bekræfte, hvis andre personer deler begivenheden.
- På en begivenhedsside kan **deltagere** tilføjes, fjernes og tildeles en anden rolle, og deres forbindelse til begivenheden kan have egne kildehenvisninger, noter og attributter.

## Arbejde med mange objekter

- Objekter, der er valgt i listevisningerne, kan **tagges** og **gøres private eller offentlige** på én gang, og **vælg alle** vælger alt, der matcher de aktuelle filtre.
- [Tags](../../../../../user-guide/tags/) vises i alle tabeller og i søgeresultater.
- Listerne har **flere filtre**, for eksempel personer efter navn eller kilder efter forfatter, og avancerede filtre kan gemmes på din enhed.
- [Opgavelisten](../../../../../user-guide/tasks/) kan filtreres og sorteres, og hver række har en statusmenu.
- Links kan åbnes i en ny fane.

## Privatliv

Begivenheder, navne, attributter, adresser og andre dele af en post viser nu en **lås**, når de er [private](../../../../../user-guide/privacy/), og deres redigeringsdialoger har en kontakt til privatliv.
En udfyldt lås betyder, at selve objektet er privat, mens en konturlås betyder, at kun forbindelsen til det er privat.
DNA-match og Y-DNA-data kan også gøres private.

## DNA

- [DNA-match](../../../../../user-guide/dna-matches/) viser en **estimeret relation** baseret på deres fælles segmenter med en advarsel, når den ikke passer med den relation, der er registreret i slægtstræet.
- [Kromosombrowseren](../../../../../user-guide/chromosome-browser/) kan farvekode match efter fælles aner, skjuler ikke længere overlappende segmenter og kan downloades som SVG.
- [Y-DNA](../../../../../user-guide/y-dna/)-linjen indeholder den dokumenterede faderlinje fra dit slægtstræ, og hver klade linker til YFull-træet.

## Import og eksport

[Import](../../../../../administration/import/) har sin egen side, og et tomt slægtstræ viser en **Kom godt i gang**-blok, der fører dertil.
Import viser deres forløb, advarer dig, når slægtstræet allerede indeholder personer, og rapporterer hvad der ikke kunne importeres – rapporten kan kopieres eller downloades, så du kan dele den i forummet.
GEDCOM 7-import er blevet mere komplet og omfatter nu vidner, adoptiv- og plejeforhold, bopæle og erhverv.
Mediefiler fra andre programmer matches efter filnavn, så en sti som `C:\Users\…\grandpa.jpg` finder `grandpa.jpg` i ZIP-arkivet.

[Eksport](../../../../../administration/export/) viser en **Download**-knap, når filen er klar.

## Hjælp i appen

Skærmbilleder, der kræver viden, som brugerfladen ikke kan give dig, har nu en **hjælpeknap** ved siden af deres overskrift, som åbner den tilsvarende side i denne dokumentation på dit sprog.
Dokumentationen har nye sider om [søgeindekset](../../../../../administration/search-index/), [Kontrollér og reparér](../../../../../administration/check-repair/) og [sikkerhedskopier](../../../../../administration/backups/).

## Andre forbedringer

- Medievisningen åbner medier i **lightboxen**, videoer får miniaturer, og lyd og video afspilles i lightboxen, i blogindlæg og i noter.
- Det **historiske kort** følger årsskyderen i realtid, dets gennemsigtighed kan ændres, og det kan justeres mere præcist.
- **Tidslinjen** og **kortet** omfatter familiebegivenheder som f.eks. vielser.
- **Relationsdiagrammet** åbner en familieforhåndsvisning, og dets separationsgrad er ikke længere begrænset til 6.
- Begivenheder viser det **historiske navn** på deres sted på begivenhedens dato.
- **Viftekortet** farvekoder efter efternavnet fra fødselsnavnet og løber ikke længere tør for hukommelse ved mange generationer.
- Ændring af din adgangskode **holder dig logget ind** og logger dig ud alle andre steder.
- Når du logger ind igen, vises de loginmetoder, der er knyttet til din konto.

## Bemærkninger til administratorer

**Med standardopsætningen til Docker er der ikke behov for at gøre noget.**
Søgeindekset for hvert slægtstræ genopbygges i baggrunden, første gang det åbnes, så søgeresultaterne kan være ufuldstændige i kort tid efter opgraderingen.

Du behøver kun at gøre noget i disse tilfælde:

- **PostgreSQL ældre end 12:** Opgradér det, da det nye søgeindeks kræver PostgreSQL 12 eller nyere.
- **Cohere-, Hugging Face- eller xAI-modeller til AI-assistenten:** Skift til en anden udbyder. Hugging Face-modeller kan fortsat bruges via dets OpenAI-kompatible slutpunkt.
- **Brugerdefineret entrypoint:** Kør `python3 -m gramps_webapi --config <config> user migrate`.
- **Installation med pip:** `gramps-gedcom7` 0.6.0 eller nyere er påkrævet.

Nye indstillinger til [AI-assistenten](../../../../../install_setup/chat/):

- `LLM_ALLOW_WRITE_PROPOSALS` giver assistenten mulighed for at foreslå ændringer for brugere med redigeringsrettigheder. Det tilføjer omkring 3.300 tokens pr. forespørgsel for disse brugere.
- `LLM_VISION` skal indstilles, hvis din model accepterer billeder. Hvert billede tæller som én enhed af AI-forbrug.

Indstillingerne `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` og `VECTOR_EMBEDDING_API_KEY` ignoreres og kan fjernes.
På SQLite kan du slette `search_index.db` før opgraderingen for at frigøre diskplads, da filen alligevel genopbygges.

Kortet kræver nu en browser med WebGL2-understøttelse.

Udgivelses-images af Gramps Web 26.11.3 indeholder Gramps Web API 3.26, som flere af de nye funktioner kræver. Hvis du kører appen og API'et separat, skal du opgradere begge.

## Tak

Disse udgivelser indeholder langt over 100 pull requests.
En stor tak til alle, der har bidraget med kode, især dem, der gjorde det for første gang:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (første bidrag),
[@igordutra](https://github.com/igordutra) (første bidrag),
[@jayhemnani9910](https://github.com/jayhemnani9910) (første bidrag),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (første bidrag),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (første bidrag),
[@pcc0x](https://github.com/pcc0x) (første bidrag),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) og
[@thobgg](https://github.com/thobgg) (første bidrag),
samt alle oversættere på [Weblate](https://hosted.weblate.org/projects/gramps-project/), som sørger for, at Gramps Web er tilgængelig på så mange sprog.

## Alle ændringer

Den komplette liste over ændringer med links til hver pull request findes i udgivelsesnoterne på GitHub:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)


Translated document in Danish:
