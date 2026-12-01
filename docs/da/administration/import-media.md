---
title: Importér mediefiler
description: Sådan uploader du mediefilerne til et importeret slægtstræ til Gramps Web som en ZIP-fil, og hvordan filer matches med medieobjekter.
---

Hvis du har [importeret et slægtstræ](../import/) og har brug for at uploade de tilsvarende mediefiler, skal du bruge **Importér mediefiler** på [Importsiden](../import/), under importen af slægtstræet. Den forventer en ZIP-fil, der indeholder de manglende mediefiler. Upload er kun mulig, når træet indeholder medieobjekter, da filerne matches med eksisterende medieobjekter – en slægtstræsfil refererer kun til sine mediefiler, så importér den først.

Filer matches med medieobjekter i dit træ på en af to måder:

- **Efter kontrolsum.** For medieobjekter, der har en kontrolsum – hvilket er tilfældet for træer, der er importeret fra Gramps Desktop – bruges filen med den matchende kontrolsum, uanset dens navn eller mappestrukturen i ZIP-filen. Dette fungerer kun, hvis kontrolsummerne i Gramps-databasen er korrekte, hvilket værktøjet til kontrol og reparation sikrer.
- **Efter sti eller filnavn.** Medieobjekter uden en kontrolsum – hvilket typisk er tilfældet efter en GEDCOM-import – matches efter den relative sti, der er gemt i medieobjektet. Hvis ingen fil i ZIP-filen har denne sti, matches de kun efter filnavn uden hensyn til store og små bogstaver (siden Gramps Web API 3.26). Dette fungerer også for absolutte stier fra andre programmer, f.eks. `C:\Users\...\Family\grandpa.jpg`, så du kan lægge alle filer i ZIP-filen. Et filnavn bruges kun, hvis det er entydigt, både i ZIP-filen og blandt de medieobjekter, der stadig ikke har en fil.

Efter uploaden vises det, hvor mange medieobjekter der blev fundet en fil til, og der vises en liste over dem, som ZIP-filen ikke indeholdt nogen fil til, med deres Gramps-id og gemte sti. Brug denne liste til at finde de manglende filer, og upload derefter en anden ZIP-fil med kun disse – filer, der allerede findes på serveren, påvirkes ikke.

Hvis flere medieobjekter har det samme filnavn i forskellige mapper, fungerer matching efter filnavn ikke for dem. Du kan enten genskabe mappestrukturen fra de gemte stier i ZIP-filen eller først importere alt til Gramps Desktop, som har flere muligheder for at knytte eksisterende mediefiler til et importeret træ, og derefter flytte til Gramps Web som beskrevet i [Fra Gramps Desktop](../import/#coming-from-gramps-desktop).

## Status for mediefiler

Sektionen **Data** under [Administrationsindstillinger](../settings/) viser:

- Det samlede antal medieobjekter i træet, og om nogen mangler en kontrolsum
- Antallet af medieobjekter, hvis tilknyttede fil mangler på serveren

Et grønt flueben angiver, at alt er i orden. Hvis der registreres problemer, vises links til de berørte objekter. Manglende kontrolsummer forekommer typisk, når data er importeret fra et format som GEDCOM, der indeholder mediereferencer, men ikke selve filerne. De manglende filer kan uploades som beskrevet ovenfor.
