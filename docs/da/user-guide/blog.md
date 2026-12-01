---
title: Brug den indbyggede blog
description: Sådan skriver og udgiver du historier om din slægtsforskning med den indbyggede blog i Gramps Web.
---

Bloggen er beregnet til at præsentere historier om din slægtsforskning.

I Gramps-databasen repræsenteres blogindlæg som kilder med en tilknyttet note, der indeholder bloggens tekst, og eventuelt mediefiler til billederne i blogindlægget. Gramps Web behandler alle kilder med mærket `Blog` som blogartikler.

## Tilføj et blogindlæg

Den hurtigste måde at skrive et indlæg på er at bruge den dedikerede formular **Nyt blogindlæg** i Gramps Web. Åbn den enten via den blå **+**-knap på blogsiden eller via menuen **Tilføj** (plusikonet) i den øverste applinje ved at vælge **Blogindlæg**.

Formularen har felter til:

- **Titel** – indlæggets titel (påkrævet)
- **Forfatter** – hvem der skrev det
- **Indhold** – en editor med formateret tekst til selve indlægget
- **Medier** – et eller flere medieobjekter. Det første bliver det forhåndsvisningsbillede, der vises over teksten; alle vises i et galleri nedenfor.
- **Mærker** og en **privat**-kontakt, som for alle andre objekter

Når du gemmer formularen, oprettes den underliggende kilde, note og mærket `Blog` for dig, som beskrevet [nedenfor](#relation-between-blog-and-sources).

### Tilføj et indlæg manuelt

Du kan også oprette et indlæg ved selv at opbygge de underliggende objekter. Dette er den eneste måde at gøre det på i Gramps Desktop ([synkroniseret](../../administration/sync/) med Gramps Web), og trinnene er de samme i begge applikationer:

- Tilføj en ny kilde. Kildens titel bliver titlen på dit blogindlæg, og kildens forfatter bliver indlæggets forfatter.
- Tilknyt eventuelt kilden til et arkiv, der svarer til din Gramps Web-blog
- Tilføj en ny note til kilden. Skriv dit blogindlæg, og kopier teksten ind i noten.
- Tilføj eventuelt en eller flere mediefiler til din kilde. Den første mediefil bruges som det forhåndsvisningsbillede til indlægget, der vises over teksten. Alle mediefiler vises nedenfor teksten som et galleri.
- Føj mærket `Blog` til kilden (opret det, hvis det ikke findes)

## Forholdet mellem blog og kilder

Da blogindlæg blot er kilder, vises alle blogartikler også på listen over kilder og som kilder i søgninger. I kildevisningen er der en knap med teksten "vis i blog", som fører dig til blogvisningen for det pågældende blogindlæg. Blogindlæggets URL indeholder også Gramps-id'et for den tilsvarende kilde, så en artikel på `yourdomain.com/blog/S0123` svarer til kilden på `yourdomain.com/source/S0123`.

Nederst i hvert blogindlæg er der en knap med teksten "detaljer", som fører dig til kildevisningen.
