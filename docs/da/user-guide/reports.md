---
title: Rapporter
description: Sådan genererer du rapporter, der kan udskrives, såsom anerapporter og efterkommerrapporter eller diagrammer, fra dit slægtstræ i Gramps Web.
---

En rapport er et formateret dokument, der kan downloades, og som genereres ud fra dataene i dit slægtstræ. Rapporter er de samme plugins, som er tilgængelige i Gramps Desktop – se [Gramps Wiki-siden om rapporter](https://gramps-project.org/wiki/index.php/Gramps_5.1_Wiki_Manual_-_Reports) for en komplet oversigt. Webgrænsefladen kører den samme rapportmotor på serveren og leverer den resulterende fil til din browser.

Du kan få adgang til rapporter fra sidepanelet.

## Rapportkategorier

Siden Rapporter viser alle tilgængelige rapporter grupperet efter kategori:

- **Tekstrapporter** – narrative eller tabellariske dokumenter såsom anerækker, efterkommerrapporter og fødselsdagskalendere. Outputformater omfatter PDF, ODT/OpenDocument, RTF, HTML og andre.
- **Grafiske rapporter** – diagrammer og visualiseringer såsom anetræer og vifte-diagrammer. Outputformater omfatter PDF, SVG, PNG og andre.
- **Træer** – diagrammer over slægtstræer.
- **Bøger** – rapportbøger med flere kapitler, der kombinerer flere tekst- og grafiske rapporter i ét dokument.
- **Websider** – generatorer til statiske websteder, der producerer et komplet sæt HTML-sider fra dit træ.

De viste rapporter afhænger af, hvilke Gramps-rapportplugins der er installeret på serveren.

## Kørsel af en rapport

Klik på en rapport for at åbne dens indstillingsside, som viser:

- **Beskrivelse** – hvad rapporten indeholder
- **Forfatter** og **version** af pluginet
- **Indstillinger** – rapportspecifikke indstillinger såsom startperson, antal generationer, outputformat, sidestørrelse og andre parametre

Tilpas indstillingerne efter behov, og klik derefter på **Generer**. Rapporten genereres på serveren, og den resulterende fil downloades automatisk til din browser.

:::tip
De fleste rapporter bruger som standard **databasens hjemmeperson** – den hjemmeperson, der er angivet i Gramps-databasen, og som kan være forskellig fra din personlige indstilling for hjemmeperson i browseren. Hvis rapporten omhandler den forkerte person, skal du ændre personindstillingen i rapportens indstillinger.
:::

:::note
Billeder i rapporter understøttes ikke.
:::
