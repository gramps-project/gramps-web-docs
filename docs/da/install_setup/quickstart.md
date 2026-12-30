---
title: Prøv lokalt
description: Sådan prøver du Gramps Web på din egen computer med en enkelt Docker-kommando.
---

Hvis du vil prøve Gramps Web på din lokale computer (Linux, Mac eller Windows) uden at forstyrre din Gramps Desktop-installation, kan du bruge Docker med følgende kommando:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Dette gør en ny, tom Gramps Web-instans tilgængelig på [http://localhost:5055](http://localhost:5055), hvor du kan oprette en administratorbruger og importere en Gramps XML-fil.

:::note
Denne enkle opsætning er kun beregnet til at prøve Gramps Web og understøttes ikke til produktionsbrug.
Da den ikke tillader kørsel af lange opgaver i en separat proces, kan import af en stor Gramps XML-fil mislykkes på grund af en timeout i førstegangsassistenten.
:::

Hvis du vil bruge mediefiler fra din computer, kan du montere Gramps-medie mappen i containeren med

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Bemærk, at dette ikke bevarer de ændringer, du foretager i databasen, når du genstarter containeren. Hvis du vil konfigurere Gramps Web korrekt, kan du læse videre om [implementering](../deployment/).
