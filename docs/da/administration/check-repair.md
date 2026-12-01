---
title: Kontrollér og verificér data
description: Sådan finder og løser du databasefejl og usandsynlige data i et slægtstræ med værktøjerne Kontrollér og reparér og Verificér data.
---

Sektionen **Behandling af slægtstræ** i [Administrationsindstillinger](../settings/) indeholder to værktøjer, der kontrollerer slægtstræet: ét til tekniske problemer i databasen og ét til usandsynlige data.

## Kontrollér og reparér database

Dette værktøj kontrollerer Gramps-databasen for interne uoverensstemmelser og løser dem, det kan – analogt med værktøjet [Kontrollér og reparér database](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) i Gramps Desktop.

Klik på **Kontrollér og reparér**, og vent på, at statusindikatoren bliver færdig. Resultatet vises under knappen:

- Hvis der ikke blev fundet nogen fejl, vises en bekræftelsesmeddelelse.
- Hvis der blev fundet fejl, vises en oversigt over de anvendte rettelser.

Kør dette værktøj, hvis du oplever uventede fejl eller uventet funktionsmåde, som kan skyldes uoverensstemmelser i databasen, f.eks. manglende relationer mellem objekter.

## Verificér data

Mens [Kontrollér og reparér database](#check-and-repair-database) leder efter *tekniske* uoverensstemmelser, leder dette værktøj efter *usandsynlige* data – analogt med værktøjet [Verificér data](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) i Gramps Desktop. Det rapporterer ting, der ikke er umulige, men som er usandsynlige nok til at fortjene et ekstra eftersyn, f.eks. en 12-årig mor eller en person, der blev 130 år.

Under **Indstillinger** kan du justere de grænseværdier, som testene bruger – maksimal alder, minimums- og maksimumsalder for at gifte sig eller få børn, maksimalt antal børn osv. – samt om manglende eller upræcise datoer skal estimeres, og om ugyldige datoer såsom 31. februar skal rapporteres. De indstillinger, du ændrer, huskes i din browser til næste kørsel; **Nulstil** gendanner standardindstillingerne.

Klik på **Verificér data** for at starte. Kontrollen kører som en baggrundsopgave, og resultaterne vises derefter under **Resultater af dataverifikation**. Dette værktøj ændrer ikke noget: Det rapporterer kun, hvad det finder.

:::note
Et resultat er ikke et bevis på en fejl. Mennesker lever længe, og store aldersforskelle forekommer, så betragt resultaterne som en liste over ting, der skal kontrolleres, ikke som en liste over ting, der skal rettes.
:::
