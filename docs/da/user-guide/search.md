---
title: Søgning
description: Sådan finder du personer, steder, kilder og andre poster med Gramps Webs fuldtekstsøgning samt søgesyntaksen.
---

Søgesiden er tilgængelig ved at klikke på forstørrelsesglasikonet i den øverste applinje eller ved at trykke på `s` [tastaturgenvejen](../shortcuts/).

## Fuldtekstsøgning

Skriv en forespørgsel i søgefeltet. Resultaterne vises, mens du skriver, fra og med det andet tegn; tryk på Enter for at søge efter et enkelt tegn. Gramps Web søger på tværs af alle objekttyper – personer, familier, begivenheder, steder, kilder, kildehenvisninger, arkiver, noter og medier – og returnerer matchende resultater rangeret efter relevans. Klik på ryd-knappen i feltet, eller tryk på Escape, for at rydde søgningen.

Hvert resultat viser objekttypen, dens navn og nogle detaljer, f.eks. en persons fødsel og død, en families vielse, forfatteren af en kilde eller den første linje i en note. Klik på et resultat for at åbne den tilsvarende detaljeside.

## Søgesyntaks

- **Alle ord skal matche.** `Müller Berlin` finder objekter, der indeholder begge ord.
- **`or`** finder objekter, der indeholder et af ordene, f.eks. `Meyer or Maier`. `and` kan også skrives mellem ord, men det gør ingen forskel.
- `or` gælder for de ord, der står direkte ved siden af det: `Meyer or Maier Berlin` betyder "(Meyer or Maier) and Berlin". Parenteser understøttes ikke.
- **Anførselstegn** matcher en sætning, dvs. ord i denne rækkefølge: `"Johann Georg"`.
- **Jokertegn:** Et afsluttende `*` matcher enhver afslutning, f.eks. matcher `Mey*` "Meyer", "Meyers", "Meyerhofer" osv. Dette fungerer også for sætninger: `"Johann Georg"*`.
- **Det sidste ord færdiggøres.** Hvis forespørgslen slutter med et bogstav eller et ciffer, søges der, som om den sluttede med `*`, så `Anna Smi` allerede finder "Anna Smith". Hvis du vil søge efter det sidste ord nøjagtigt, skal du afslutte forespørgslen med et mellemrum eller sætte ordet i anførselstegn. Det samme gælder for søgefelterne i objektvælgerne og [kortet](../map/#search).
- `or` og `and` genkendes uanset store og små bogstaver. Hvis du vil søge efter et af disse ord selv, skal du sætte det i anførselstegn.
- Ord kan ikke udelukkes; der findes ikke noget "not".

## Hvad søgningen finder

- Accenter behøver ikke at matche: "Müller" finder også "Muller", og "muller" finder "Müller".
- Familier og begivenheder findes også via navnene på deres personer, f.eks. finder "Müller" familierne og begivenhederne for alle, der hedder Müller. Disse resultater rangeres under direkte match.
- Standardtyper findes via deres navne på dit grænsefladesprog, f.eks. finder "Taufe" dåb i den tyske grænseflade.
- Understregningstegn adskiller ord, så "microfilm" finder en mediefil med navnet `scanned_microfilm.png`.
- Brugere, der ikke kan se private poster, finder ikke objekter via private oplysninger, f.eks. en familie via navnet på et privat medlem.

## Filtrering efter objekttype

Under søgefeltet kan du med til/fra-knapper for hver objekttype (Personer, Familier, Begivenheder, Steder, …) begrænse resultaterne til en eller flere bestemte typer. Som standard søges der i alle typer. Hvis du aktiverer en eller flere knapper, begrænses resultaterne til kun disse typer.
