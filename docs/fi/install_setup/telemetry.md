---
title: Telemetria
description: Mitä anonymisoituja telemetriatietoja Gramps Web -palvelin lähettää, miksi ja miten se poistetaan käytöstä.
---

Gramps Web API:n versiosta 3.2.0 alkaen Gramps Web lähettää oletusarvoisesti täysin anonymisoituja telemetriatietoja 24 tunnin välein Gramps Web -tiimin hallinnoimaan analytiikkapäätepisteeseen. Tällä sivulla kerrotaan kerätyistä telemetriatiedoista, niiden käytöstä ja siitä, miten voit poistaa toiminnon käytöstä halutessasi.

## Mitä tietoja kerätään?

Telemetriatiedot ovat pieni seuraavanlainen JSON-hyötykuorma:

```json
{
  "server_uuid": "c04325bfa7ae4578bcf134ec8fc046a7",
  "tree_uuid": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
  "timestamp": 1701234567,
}
```

Kuten voit itse tarkistaa [lähdekoodista](https://github.com/gramps-project/gramps-web-api/blob/master/gramps_webapi/api/telemetry.py#L83-L87), palvelimen ja puun tunnisteet ovat yksilöllisiä palvelimelle ja puulle, mutta ne eivät sisällä henkilötietoja. `timestamp` on nykyinen aika Unix-aikaleimana

## Miksi tietoja kerätään?

Yksilöllisen tunnisteen lähettäminen kerran päivässä antaa Gramps Web -tiimille mahdollisuuden seurata, kuinka monta yksilöllistä palvelinta käyttää Gramps Webiä ja kuinka montaa yksilöllistä puuta käytetään.

Tämä on tärkeää Gramps Webin käyttämien ulkoisten palvelujen, kuten karttatiilien, vaikutusten ymmärtämiseksi.

## Miten tiedot kerätään?

Kun Gramps Web API -palvelimellesi tehdään pyyntö, se tarkistaa, onko telemetriaa lähetetty viimeisten 24 tunnin aikana (tarkistamalla paikallisen välimuistin avaimen). Jos ei ole, edellä kuvattu hyötykuorma lähetetään päätepisteeseen, joka kirjaa tiedot.

Kirjauspäätepiste on isännöity Google Cloud Runissa, ja se otetaan suoraan käyttöön [avoimen lähdekoodin repositoriosta](https://github.com/DavidMStraub/cloud-run-telemetry), joten voit tarkastella, miten tietoja käsitellään.

## Mitä tiedoille tehdään?

Ensisijaisesti Gramps Web -tiimi ei käytä mitään muita tietoja anonymisoidun hyötykuorman lisäksi, joita voitaisiin teoreettisesti kerätä (kuten palvelimen IP-osoitetta).

Kerätyt anonymisoidut tunnisteet ja aikaleima yhdistetään seuraavanlaisten kaavioiden tuottamiseksi:

- Aktiivisten Gramps Web -asennusten määrä ajan funktiona
- Aktiivisten Gramps Web -puiden määrä ajan funktiona

Nämä kaaviot julkaistaan Gramps Webin dokumentaatiosivustolla.

## Miten telemetrian voi poistaa käytöstä?

Koska tilastotiedot ovat hyödyllisiä Gramps Web -tiimille ja olemme varmistaneet, ettei henkilötietoja lähetetä, **olisimme kiitollisia, jos et poistaisi telemetriaa käytöstä!**

Gramps Web antaa kuitenkin käyttäjille täyden hallinnan, joten voit tietysti halutessasi poistaa toiminnon käytöstä.

Voit tehdä tämän asettamalla `DISABLE_TELEMETRY`-määritysvaihtoehdon arvoon `True` (esimerkiksi asettamalla `GRAMPSWEB_DISABLE_TELEMETRY`-ympäristömuuttujan arvoksi `true` &ndash; katso lisätietoja [määritysohjeista](../configuration/)).
