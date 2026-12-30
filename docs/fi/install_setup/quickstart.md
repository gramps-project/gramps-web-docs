---
title: Kokeile paikallisesti
description: Kuinka kokeilla Gramps Webiä omalla tietokoneellasi yhdellä Docker-komennolla.
---

Voit kokeilla Gramps Webiä paikallisella tietokoneellasi (Linux, Mac tai Windows) vaikuttamatta Gramps Desktop -asennukseesi käyttämällä Dockeria seuraavalla komennolla:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Tämä tekee uuden, tyhjän Gramps Web -instanssin saataville osoitteessa [http://localhost:5055](http://localhost:5055), jossa voit luoda järjestelmänvalvojan käyttäjän ja tuoda Gramps XML -tiedoston.

:::note
Tämä yksinkertainen määritys on tarkoitettu vain Gramps Webin kokeilemiseen, eikä sitä tueta tuotantokäytössä.
Koska se ei salli pitkien tehtävien suorittamista erillisessä prosessissa, suuren Gramps XML -tiedoston tuonti saattaa epäonnistua ensimmäisen suorituksen ohjatun toiminnon aikakatkaisun vuoksi.
:::

Voit käyttää tietokoneellasi olevia mediatiedostoja liittämällä Gramps-mediakansion säilöön komennolla

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Huomaa, että tämä ei säilytä tietokantaan tekemiäsi muutoksia, kun käynnistät säilön uudelleen. Määritä Gramps Web asianmukaisesti jatkamalla lukemista kohdasta [Käyttöönotto](../deployment/).
