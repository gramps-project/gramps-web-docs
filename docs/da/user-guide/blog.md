---
title: Brug den indbyggede blog
description: Sådan skriver og udgiver du historier om din families historie med Gramps Webs indbyggede blog.
---

Bloggen er beregnet til at præsentere historier om din slægtsforskning.

I Gramps-databasen repræsenteres blogindlæg som kilder med en tilknyttet note, der indeholder bloggens tekst, og eventuelt mediefiler til billederne i blogindlægget. Gramps Web behandler alle kilder med et mærke `Blog` som blogartikler.

## Tilføj et blogindlæg

Den hurtigste måde at skrive et indlæg på er at bruge den dedikerede formular **Nyt blogindlæg** i Gramps Web. Åbn den enten fra den blå **+**-knap på blogsiden eller fra menuen **Tilføj** (plusikonet) i den øverste applinje ved at vælge **Blogindlæg**.

Formularen har felter til:

- **Titel** – indlæggets titel (påkrævet)
- **Forfatter** – hvem der skrev det
- **Dato** – datoen for indlægget, som bestemmer dets placering i bloggen. Hvis du redigerer et indlæg senere, ændres den ikke.
- **Indhold** – en teksteditor med avanceret formatering til selve indlægget
- **Medier** – et eller flere medieobjekter. Det første bliver det eksempelbillede, der vises over teksten; alle vises i et galleri under den.
- **Mærker** og en **privat**-kontakt, som for ethvert andet objekt

Når du gemmer formularen, oprettes den underliggende kilde, note og det tilhørende `Blog`-mærke for dig som beskrevet [nedenfor](#relation-between-blog-and-sources).

Hvis du vil redigere eller slette et indlæg, skal du åbne det i redigeringstilstand. Når du sletter et indlæg, slettes dets kilde, men noten med teksten bevares.

### Tilføj et indlæg manuelt

Du kan også oprette et indlæg ved selv at oprette de underliggende objekter. Dette er den eneste måde at gøre det på i Gramps Desktop ([synkroniseret](../../administration/sync/) med Gramps Web), og trinnene er de samme i begge applikationer:

- Tilføj en ny kilde. Kildens titel bliver titlen på dit blogindlæg, og kildens forfatter bliver indlæggets forfatter.
- Tilknyt eventuelt kilden til et arkiv, der svarer til din Gramps Web-blog
- Tilføj en ny note til kilden. Skriv dit blogindlæg, og kopiér teksten ind i noten.
- Tilføj eventuelt en eller flere mediefiler til din kilde. Den første mediefil bruges som indlæggets eksempelbillede, der vises over teksten. Alle mediefiler vises under teksten som et galleri.
- Føj mærket `Blog` til kilden (opret det, hvis det ikke findes)
- Tilføj eventuelt en attribut `Date` til kilden med datoen for indlægget, f.eks. `2026-12-24`. Uden den bruges datoen for den seneste ændring af kilden.

## Forholdet mellem blog og kilder

Da blogindlæg blot er kilder, vises alle blogartikler også på listen over kilder og som kilder i søgninger. I kildevisningen findes der en knap "vis i blog", som fører dig til blogvisningen for det pågældende blogindlæg. Blogindlæggets URL indeholder også Gramps-id'et for den tilsvarende kilde, så en artikel på `yourdomain.com/blog/S0123` svarer til kilden på `yourdomain.com/source/S0123`.

Nederst i hvert blogindlæg findes der en knap "detaljer", som fører dig til kildevisningen.
