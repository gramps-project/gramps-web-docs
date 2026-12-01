---
title: Notifikationer
description: Sådan følger du ændringer foretaget af andre brugere og status for baggrundsopgaver, såsom import og rapporter, i notifikationerne i Gramps Web.
---

Klokken i den øverste applinje åbner notifikationerne. Et badge på klokken viser antallet af ulæste notifikationer. Menuen viser kørende opgaver og de seneste notifikationer; **Vis alle** åbner den fulde notifikationslog. På små skærme åbner klokken loggen direkte.

Notifikationer omfatter:

- **Ændringer foretaget af andre brugere.** Når andre brugere ændrer træet, mens du bruger Gramps Web, angiver en notifikation, hvem der ændrede hvad, f.eks. "Rediger person" eller "12 ændringer". Klik på den for at åbne ændringen i [revisionshistorikken](../revisions/). Ændringer, der ikke har en Gramps Web-bruger, f.eks. ændringer foretaget direkte i en delt database med Gramps Desktop, vises uden et navn. Dette er kun tilgængeligt for brugere, der kan se revisionshistorikken (medlemmer og derover).
- **Baggrundsopgaver** – såsom import og eksport, generering af rapporter, OCR-tekstgenkendelse, databaseopgraderinger, sletning eller redigering af mange objekter samt genopbygning af søgeindekser – viser deres status (f.eks. afventer, startet, i gang) og giver dig besked, når de afsluttes eller mislykkes.
- **Fejl**, der opstod under din session – mislykkede API-anmodninger, fejl i baggrundsopgaver, fejl ved lagring eller fejl på browserniveau.

Afsluttede eksporter og mediearkiver kan downloades fra deres notifikation, også efter at du har forladt [eksportsiden](../../administration/export/).

Nogle notifikationer indeholder strukturerede detaljer, såsom fejlmeddelelsen for en mislykket opgave. Hvis du klikker på en sådan post i notifikationsloggen, åbnes en dialog med en opdeling af fejldataene og en **Kopiér JSON**-knap. Dette er nyttigt, når du rapporterer en fejl, da JSON indeholder de nøjagtige fejloplysninger fra serveren.

Brug **Ryd alle** i notifikationsloggen for at afvise alle notifikationer.

Opgaver, der ændrer hele træet, såsom en import, en gendannelse, sletning af alle objekter eller genopbygning af søgeindekset, kan ikke køre på samme tid. Hvis du starter en, mens en anden kører, vises en meddelelse om, at en anden opgave allerede kører på dette træ, og den kørende opgave vises med dens status.

:::note
Notifikationer gemmes kun i hukommelsen og ryddes, når du genindlæser siden. Gramps Web søger kun efter ændringer foretaget af andre brugere, mens det er åbent, så ændringer foretaget, mens du var væk, rapporteres ikke; se [Revisionshistorik](../revisions/) for disse.
:::
