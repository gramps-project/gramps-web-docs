---
title: Gramps Web DigitalOceanin 1-Click-sovellus
description: Kuinka otat käyttöön itse isännöidyn Gramps Web -instanssin DigitalOceanin 1-Click-sovelluksella.
---

Sen sijaan, että [määrittäisit Gramps Webin itse](../deployment/), voit myös käyttää [Gramps Web DigitalOcean 1-Click -sovellusta](https://marketplace.digitalocean.com/apps/gramps-web?refcode=b1d13ebe86ac&action=deploy). DigitalOcean isännöi Gramps Webin esittelyversiota.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOceanin suosittelumerkki" /></a>

Osana määritysprosessia sinun on luotava DigitalOcean-tili ja valittava maksullinen palvelupaketti käytettävälle "dropletille" (virtuaalikoneelle).

Tätä voidaan perustellusti pitää tällä hetkellä yksinkertaisimpana tapana ottaa käyttöön oma, itse isännöity Gramps Web -instanssi SSL-suojauksella ilman oman laitteiston käyttöä.

:::note
Huomaa, että maksat DigitalOceanille hosting-palveluista. Grampsin avoimen lähdekoodin projekti ei tarjoa maksullista tukea.
:::

## Vaihe 1: Luo DigitalOcean-tili

Luo tili osoitteessa [DigitalOcean](https://www.digitalocean.com/), jos sinulla ei vielä ole tiliä.

## Vaihe 2: Luo droplet

- Siirry sivulle [Gramps Web 1-Click App](https://marketplace.digitalocean.com/apps/gramps-web?refcode=b1d13ebe86ac&action=deploy) ja napsauta "Create Gramps Web Droplet".
- Valitse palvelupaketti, jossa on vähintään 2 Gt RAM-muistia.
- Määritä dropletin todennus
- Napsauta "Create Droplet"

## Vaihe 3: Määritä verkkotunnus

Tarvitset verkkotunnuksen (tai aliverkkotunnuksen). Jos omistat verkkotunnuksen, ohjaa se dropletisi IP-osoitteeseen. Muussa tapauksessa voit käyttää ilmaista palvelua, kuten [DuckDNS](https://www.duckdns.org/).

## Vaihe 4: Kirjaudu dropletiin

Muodosta SSH-yhteys dropletiin. Näytölle pitäisi tulla viesti "Welcome to the Gramps Web DigitalOcean 1-click app setup!". Jos näin ei tapahdu, odota muutama minuutti ja yritä uudelleen (asennus ei ole vielä valmis).

Määritysskripti pyytää sinulta verkkotunnuksen (esim. `mygrampswebinstance.duckdns.org`) ja sähköpostiosoitteen (jota tarvitaan Let's Encrypt -varmenteeseen). Lisäksi se pyytää halutessasi SMTP-asetuksia, joita Gramps Web käyttää sähköpostien lähettämiseen, esimerkiksi salasanojen palautuksia varten; ohita tämä jättämällä SMTP-isäntä tyhjäksi.

Kun tämä on tehty, odota, että määritys valmistuu taustalla

## Vaihe 5: Käynnistä Gramps Web

Gramps Web -instanssisi pitäisi nyt olla käytettävissä verkkotunnuksesi juuressa kelvollisella SSL-varmenteella, ja siinä pitäisi näkyä ensimmäisen käynnistyksen ohjattu toiminto.

## Määrityksen muuttaminen myöhemmin

Määritysskripti tallentaa perus-URL-osoitteen ja sähköpostiasetukset tiedostoon `/root/letsencrypt.env` [määritysasetuksina](../configuration/), joiden etuliite on `GRAMPSWEB_`, esimerkiksi

```
GRAMPSWEB_EMAIL_HOST=smtp.example.com
GRAMPSWEB_EMAIL_PORT=587
GRAMPSWEB_EMAIL_USE_STARTTLS=true
```

Voit lisätä asetuksia tai muuttaa niitä muokkaamalla tätä tiedostoa dropletissa ja ottamalla muutoksen käyttöön komennolla

```bash
cd /opt/grampsweb && docker compose up -d
```
