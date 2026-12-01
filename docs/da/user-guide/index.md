---
title: Brugervejledning
description: 'Sådan bruger du Gramps Web: navigering i grænsefladen, startsiden og installation af Gramps Web som app.'
---

Dette afsnit dokumenterer de funktioner, der er tilgængelige for brugere af Gramps Web.

:::note[Kan du ikke se alle funktioner?]
Gramps Web bruger et rollebaseret tilladelsessystem. Nogle funktioner – såsom redigering af data, administration af tags eller visning af private poster – er kun tilgængelige for brugere med tilstrækkelige tilladelser. Du kan se din aktuelle rolle under [Brugerindstillinger](settings/). Hvis du har brug for flere adgangsrettigheder, skal du kontakte ejeren af dit slægtstræ eller en administrator. Se [Brugersystem](../install_setup/users/) for en beskrivelse af alle roller.
:::

## Navigering i grænsefladen

### Hovednavigation

Sidepanelet (eller hamburgermenuen på mobilen) er den primære måde at navigere mellem sektioner på:

- **Startside** – dashboardet (se nedenfor)
- **Blog** – slægtshistorier skrevet som blogindlæg
- **Slægtstræ** – interaktive slægtstræsdiagrammer
- **Tidslinje** – kronologisk visning af begivenheder i hele slægtstræet (kræver en tilstrækkeligt ny version af Gramps Web API)
- **Kort** – geografisk visning af steder i slægtstræet
- **DNA** – værktøjer til analyse af DNA-match
- **Lister** – gennemse alle objekter af hver type: Personer, Familier, Begivenheder, Steder, Kilder, Kildehenvisninger, Arkiver, Noter
- **Medier** – gennemse alle mediefiler (fotos, dokumenter osv.)
- **Assistent** – AI-chatassistent (hvis aktiveret af administratoren)
- **Historik** – objekter, der for nylig er blevet ændret
- **Bogmærker** – dine gemte bogmærker
- **Opgaver** – slægtsforskningsopgaver
- **Rapporter** – generer rapporter
- **Eksport** – eksporter slægtstræet
- **Revisioner** – fuld transaktionshistorik (synlig for medlemmer og derover)

:::note
Tags administreres ikke længere fra sidepanelet – administration af tags er flyttet til [Administrationsindstillinger](../administration/settings/#tags) (kun ejer/administrator). Se [Tags](tags/) for at få oplysninger om, hvordan tags bruges.
:::

### Appens toplinje

Linjen øverst på hver side indeholder:

- **Tilføj** (plusikon, synligt for bidragydere og derover) – åbner en menu, hvor du kan oprette et nyt objekt: Person, Familie, Begivenhed, Sted, Kilde, Kildehenvisning, Arkiv, Note, Medieobjekt eller Opgave
- **Søg** (forstørrelsesglas) – åbner søgesiden
- **Klokke** – åbner [notifikationerne](notifications/), herunder ændringer foretaget af andre brugere og afsluttede baggrundsopgaver
- **Brugerikon** – åbner indstillingsmenuen: Brugerindstillinger, Administration (kun ejere), Administrer brugere (kun ejere), Systemoplysninger

## Startsiden (dashboardet)

Dashboardet vises, når du logger ind første gang. Det har to kolonner:

**Venstre kolonne:**

- **Kort med startperson** – viser navnet, fotoet (hvis det findes) og vigtige oplysninger om den valgte startperson med et link til den fulde profil samt hurtig navigation til slægtstræet. Klik på knappen **Vælg startperson** på kortet for at søge efter og vælge en anden person.
- **Mærkedage** – kommende fødselsdage og årsdage fra slægtstræet baseret på dags dato.
- **Senest ændret** – en kort liste over de senest ændrede objekter, som er nyttig til at følge samarbejdsbaserede redigeringer.

**Højre kolonne:**

- **Seneste blogindlæg** – de seneste indlæg fra [bloggen](blog/), hvis der findes nogen.
- **Statistik** – en oversigt over antallet af objekter i slægtstræet (antal personer, familier, begivenheder osv.).

Mens slægtstræet stadig er tomt, skjuler dashboardet de paneler, der ikke ville have noget at vise, og viser i stedet et **Kom godt i gang**-kort for brugere med redigeringstilladelser: først får du mulighed for at oprette en person eller importere en slægtstræsfil, og når der findes personer, kan du forbinde dem ved at oprette en familie. Kortet forsvinder, så snart slægtstræet indeholder en familie.

Hvis slægtstræets administrator har konfigureret en **note på startsiden** og/eller et **billede på startsiden**, vises disse tydeligt over hovedkolonnerne. Billedet vises ved siden af noteteksten, når begge er angivet. Se [Administrationsindstillinger](../administration/customization/) for at få oplysninger om, hvordan du konfigurerer dette.

:::tip
Hvis slægtstræet er tomt, og du har redigeringstilladelser, viser dashboardet en "Kom godt i gang"-prompt med knapper til at tilføje din første person eller importere en slægtstræsfil.
:::

## Installation af Gramps Web som app

Gramps Web er en progressiv webapp (PWA), hvilket betyder, at din browser kan installere den sammen med dine andre programmer i stedet for at holde den åben i en browserfane. Den får derefter sit eget ikon og åbnes i sit eget vindue uden adresselinjen og browserens værktøjslinjer.

Hvordan du installerer den, afhænger af din browser:

- **Android (Chrome)** – åbn menuen, og vælg "Installer app" eller "Føj til startskærm".
- **iOS/iPadOS (Safari)** – tryk på delingsknappen, og vælg "Føj til hjemmeskærm".
- **Computer (Chrome, Edge)** – klik på installationsikonet yderst til højre i adresselinjen, eller brug browsermenuens punkt "Installer".
- **Computer (Firefox, Safari)** – installation understøttes ikke; brug en normal browserfane eller et normalt browservindue.

Der ændres ikke noget i den måde, Gramps Web fungerer på, og ingen data gemmes anderledes – det er den samme applikation, som blot vises som en selvstændig app.

:::note
Gramps Web skal stadig have forbindelse til din server for at vise dine data, så en installeret app giver dig ikke mulighed for at gennemse dit slægtstræ offline.
:::
