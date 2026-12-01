---
title: Päivitä Gramps Web
description: Docker Compose -pohjaisen Gramps Web -asennuksen päivittäminen uusimpaan versioon.
---

Jos käytät jotakin Docker Composeen perustuvaa asennustapaa, Gramps Webin päivittäminen uusimpaan versioon on helppoa. Suorita seuraavat komennot kansiossa, jossa `docker-compose.yml` sijaitsee

```bash
docker compose pull
docker compose up -d
```

[Gramps Web API](https://github.com/gramps-project/gramps-web-api) -ohjelmiston pienempien versiopäivitysten kohdalla tämä riittää. Seuraa kuitenkin [Gramps Web API:n julkaisutietoja](https://github.com/gramps-project/gramps-web-api/releases), sillä muutokset voivat rikkoa yhteensopivuuden ja edellyttää lisätoimenpiteitä tai määritysten muuttamista.

Huomaa, että oletusarvoinen `grampsweb:latest`-Docker-kuva yhdistää aina API:n uusimman version ja käyttöliittymän uusimman version. Jos haluat päivittää nämä kaksi komponenttia erikseen – mikä on mahdollista – tarvitset tässä kuvattua monimutkaisemman asennuksen.
