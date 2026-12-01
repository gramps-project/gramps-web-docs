---
title: Tilpas træet
description: Sådan ændrer ejere af træer navnet, farverne, apptitlen og startsiden for et Gramps Web-træ for alle brugere.
---

Ejere og administratorer af træer kan tilpasse træets navn og udseende samt dets startside for alle brugere. Disse indstillinger findes i sektionerne **Træindstillinger** og **Tilpasning** under [Administrationsindstillinger](../settings/).

## Slægtstræets navn

:::note
Omdøbning af træet fungerer kun i en [opsætning med flere træer](../../install_setup/multi-tree/) eller når `TREE_ID` er angivet eksplicit i [serverkonfigurationen](../../install_setup/configuration/). På en standardinstallation med ét træ, hvor `TREE_ID` ikke er angivet, vil dette medføre en fejl.
:::

Dette gør det muligt at ændre navnet på den underliggende Gramps-database med slægtstræet. Indtast et nyt navn, og klik på **Omdøb** for at anvende det.

:::tip
Hvis du kun vil ændre det navn, der vises i applinjen, uden at omdøbe databasen, skal du i stedet bruge indstillingen [Apptitel](#apptitel).
:::

## Forskeroplysninger

Angiv navn, adresse og kontaktoplysninger for den primære forsker. Disse oplysninger indlejres i eksporter (f.eks. GEDCOM-filer).

## Temafarver

Angiv en brugerdefineret **primærfarve** og **accentfarve** for Gramps Web-grænsefladen. Disse farver anvendes for alle brugere af dette træ og træder i kraft med det samme efter lagring.

Brug farvevælgerne til at vælge farver, og klik derefter på **Gem**. Klik på **Nulstil** for at gendanne standardindstillingerne.

## Apptitel

Angiv en brugerdefineret titel for applikationen. Hvis den er angivet, tilsidesætter den slægtstræets navn i browserens titellinje og den øverste applinje.

Indtast en titel, og klik på **Gem**. Lad feltet være tomt for at bruge standarden (slægtstræets navn).

## Note på startsiden

Vælg et Gramps-objekt af typen **Note**, der skal vises på dashboardets startside. Noteindholdet vises under dashboardets hovedkolonner og er synligt for alle brugere med adgang til træet.

Brug objektvælgeren til at søge efter og vælge en note, og gem derefter. Klik på **Fjern** for at rydde den aktuelle note på startsiden.

## Billede på startsiden

Vælg et Gramps-objekt af typen **Media**, der skal vises som et billede på dashboardets startside. Når det kombineres med en note på startsiden, vises billedet ved siden af noteteksten. Uden en note vises kun billedet.

Brug objektvælgeren til at søge efter og vælge et medieobjekt, og gem derefter. Klik på **Fjern** for at rydde det aktuelle billede på startsiden.

## Eksportér/importér indstillinger

Indstillinger på træniveau (apptitel, temafarver, note/billede på startsiden osv.) kan eksporteres som en JSON-fil med henblik på sikkerhedskopiering eller kopiering til en anden Gramps Web-instans.

- Klik på **Eksportér indstillinger** for at downloade de aktuelle indstillinger som en JSON-fil.
- Klik på **Importér træindstillinger** for at uploade en tidligere eksporteret JSON-fil og anvende indstillingerne.
