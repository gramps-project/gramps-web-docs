---
title: Redigering af slægtstræet
description: Sådan tilføjer du forældre, børn, partnere og søskende direkte i slægtstrædiagrammet i Gramps Web.
---

[Slægtstrædiagrammerne](../tree/) giver dig en hurtig måde at opbygge og udvide strukturen i dit slægtstræ på uden at forlade diagrammet.

:::note
Redigering af træet er tilgængelig under fanerne Anetræ, Efterkommertræ, Timeglasgraf og Relationsgraf. Den er ikke tilgængelig i Viftekort og Levetider. Kun brugere med rollen Redaktør eller højere kan bruge den.
:::

## Sådan går du ind i og ud af redigeringstilstand

Brugere med redigeringstilladelser ser en flydende penneknap (nederst til højre) på understøttede diagramsider. Klik på den for at gå ind i redigeringstilstand – eller tryk på `e` [tastaturgenvejen](../shortcuts/). Appbjælken viser en indikator for redigeringstilstand.

Hver ændring (tilføjelse eller sammenkædning af en person) gemmes straks i databasen, når den bekræftes i dialogboksen. Klik på lukknappen i appbjælken, eller skift til en anden diagramfane, for at afslutte redigeringstilstanden.

:::note
Når du skifter diagramfane, afsluttes redigeringstilstanden automatisk.
:::

## Tilføjelse af et familiemedlem

I redigeringstilstand viser hvert personkort i diagrammet en lille **+**-knap. Når du klikker på den, åbnes dialogboksen **Tilføj familiemedlem** for personen med et eller to ikoner for hver tilgængelig relation:

- **Far** – vises kun, hvis personen endnu ikke har en far i sin primære forældrefamilie
- **Mor** – vises kun, hvis personen endnu ikke har en mor i sin primære forældrefamilie
- **Barn**
- **Ægtefælle**

Hver relation har to indstillinger side om side:

- **Linkikon** – forbind en eksisterende person, der allerede findes i databasen
- **+ ikon** – opret en helt ny person

## Sammenkædning af en eksisterende person

Vælg linkikonet, og søg efter personen ved navn. Vælg personen i resultaterne for at oprette familierelationen.

For et **barn** kan du også angive relationstypen til far og mor (Biologisk, Adopteret, Stedbarn osv.).

For en **ægtefælle** kan du angive familierelationstypen (Gift, Civilt partnerskab, Ukendt osv.).

## Oprettelse af en ny person

Vælg + ikonet for at åbne en minimal oprettelsesformular. De tilgængelige felter er:

- **Navn** (fornavn og efternavn)
- **Køn** (Ukendt, Mand, Kvinde, Andet)
- **Fødselsdato og -sted**
- **Dødsdato og -sted**

Den nye person gemmes og knyttes straks til den valgte person i diagrammet.

## Begrænsninger

Træets redigeringsvisning er beregnet til hurtigt at opbygge et skelet for et slægtstræ. Brug personens detaljeside til alt ud over det grundlæggende: kildehenvisninger, noter, medier, attributter, alternative navne, eksisterende begivenhedsoplysninger, flere forældrefamilier (kun den primære familie er tilgængelig her) og håndtering af flere ægtefæller.

Brug **Personoplysninger** (kontoikonet i værktøjslinjen) for at gå direkte til den fulde redigeringsvisning for den person, der aktuelt er centreret.
