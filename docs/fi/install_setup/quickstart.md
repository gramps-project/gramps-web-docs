---
title: Kokeile paikallisesti
description: Kuinka voit kokeilla Gramps Webiä omalla tietokoneellasi yhdellä Docker-komennolla.
---

Voit kokeilla Gramps Webiä paikallisella tietokoneellasi (Linux, Mac tai Windows) vaikuttamatta Gramps Desktop -asennukseesi käyttämällä Dockeria seuraavan komennon kanssa:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Tämä tekee uuden, tyhjän Gramps Web -esiintymän saataville osoitteessa [http://localhost:5055](http://localhost:5055), jossa voit luoda ylläpitäjäkäyttäjän ja tuoda Gramps XML -tiedoston.

:::note
Koska tämä yksinkertainen määritys ei mahdollista pitkien tehtävien suorittamista erillisessä prosessissa, suuren Gramps XML -tiedoston tuonti saattaa epäonnistua ensimmäisen käynnistyksen ohjatun toiminnon aikakatkaisun vuoksi.
:::

Voit käyttää tietokoneellasi olevia mediatiedostoja liittämällä Gramps-mediakansion säilöön komennolla

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Huomaa, että tämä ei säilytä tietokantaan tekemiäsi muutoksia, kun käynnistät säilön uudelleen. Voit määrittää Gramps Webin asianmukaisesti jatkamalla lukemista kohdasta [Käyttöönotto](../deployment/).
