---
title: Mærkater
description: Sådan opretter du mærkater i Gramps Web, anvender dem på personer og andre objekter og filtrerer efter dem.
---

Mærkater er betegnelser, der kan anvendes på alle objekter i Gramps-databasen – personer, familier, begivenheder, steder, kilder, kildehenvisninger, arkiver, noter og medier. De er nyttige til at gruppere og filtrere objekter. Mærkater gemmes i Gramps-slægtstræsdatabasen og deles mellem alle brugere; de er også fuldt kompatible med mærkater, der er oprettet i Gramps Desktop.


## Administration af mærkater

Mærkater administreres fra sektionen **Mærkater** i [Administrationsindstillinger](../../administration/settings/#tags), som kun er tilgængelig for brugere med rollen Ejer eller Administrator. Den viser alle eksisterende mærkater og giver dig mulighed for at:

- **Oprette** en ny mærkat ved hjælp af knappen **Ny mærkat**
- **Omdøbe** en mærkat ved hjælp af ikonet til redigering (blyant)
- **Ændre farven** på en mærkat ved hjælp af farvevælgeren
- **Slette** en mærkat ved hjælp af sletteikonet

:::note
Når du sletter en mærkat, fjernes den fra alle objekter, den blev anvendt på.
:::

## Anvendelse af mærkater på objekter

Mærkater kan anvendes på eller fjernes fra et objekt på dets detaljeside, når du er i redigeringstilstand. Hvis du vil mærke mange objekter på én gang, skal du vælge dem på en liste og bruge handlingen **Tilføj mærkat** eller **Fjern mærkat** – se [Lister](../lists/#tags-and-privacy).

Mærkater vises i kolonnen **Mærkater** på listerne samt i søgeresultater, bogmærker og historik. Hvis en liste ikke viser kolonnen, skal du aktivere den i kolonnevælgeren.

## Filtrering efter mærkat

Alle [sider med objektlister](../lists/) (Personer, Familier, Begivenheder, Steder, Kilder, Kildehenvisninger, Arkiver, Noter, Medier) indeholder et mærkatfilter. Brug det til kun at vise objekter, som har fået anvendt en bestemt mærkat.

## Særlige mærkater

To mærkater har en særlig betydning i Gramps Web:

- **`Blog`** – enhver kilde med mærkatet `Blog` behandles som et blogindlæg og vises i visningen [Blog](../blog/)
- **`ToDo`** – enhver note med mærkatet `ToDo` behandles som en researchopgave og vises i visningen [Opgaver](../tasks/)

Disse mærkater oprettes automatisk, første gang du bruger funktionerne Blog eller Opgaver. Hvis du omdøber eller sletter dem, fungerer den tilsvarende funktion ikke længere.
