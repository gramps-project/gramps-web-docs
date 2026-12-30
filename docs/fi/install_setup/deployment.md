---
title: Gramps Webin käyttöönotto Dockerilla
description: Vaiheittainen opas Gramps Webin isännöintiin omalla palvelimellasi Docker Composen avulla.
---

Kätevin tapa isännöidä Gramps Webiä omalla palvelimellasi (tai virtuaalipalvelimellasi) on Docker Composen avulla.

Oletamme, että Docker ja Docker Compose on jo asennettu järjestelmääsi. Isäntäjärjestelmänä voit käyttää Windowsia, Mac OS:ää tai Linuxia. Tuettuihin arkkitehtuureihin kuuluvat x86-64:n (pöytätietokonejärjestelmät) lisäksi myös ARM-järjestelmät, kuten Raspberry Pi, joka voi toimia edullisena mutta riittävän tehokkaana verkkopalvelimena.

:::note
Sinun ei tarvitse asentaa Grampsia palvelimelle, koska se sisältyy Docker-levykuvaan.
:::

## Vaihe 1: Dockerin määritys

Luo palvelimelle uusi tiedosto nimeltä `docker-compose.yml` ja lisää siihen seuraava sisältö: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Tämä luo kuusi nimettyä taltiota, jotta kaikki olennaiset tiedot säilyvät säilön uudelleenkäynnistyksen yhteydessä.

:::note
Jos muokkaat tätä tiedostoa tai käytät muuta säilöalustaa, pidä kaikki kolme palvelua: verkkopalvelin, Celery-työntekijä ja Redis (tai Valkey).
Työntekijä suorittaa pitkiä tehtäviä, kuten tuonteja, hakuindeksointia ja raportteja, ja tarvitsee saman määrityksen ja samat taltiot kuin verkkopalvelin.
Pelkkää verkkopalvelinsäilöä ei tueta tuotannossa, ja `CELERY_CONFIG`-asetuksen määrittäminen ilman käynnissä olevaa työntekijää jättää tehtävät jumiin jonoon.
:::

Aseta `GRAMPSWEB_BASE_URL` osoitteeksi, josta Gramps Webiin päästään, esimerkiksi `https://gramps.mydomain.com`. Sitä käytetään sähköpostiviestien, kuten salasanan palautusviestien, linkkien luomiseen. Jos haluat lähettää sähköposteja, lisää myös [määrityksessä](../configuration/) kuvatut sähköpostiasetukset.

:::caution
Edellä kuvattu määritys tuo ohjelmointirajapinnan isäntäkoneen porttiin 80 **ilman SSL/TLS-suojausta**. Voit käyttää tätä paikalliseen testaukseen, mutta älä altista sitä suoraan internetiin, sillä se on täysin suojaamaton!
:::

## Vaihe 2: Suojattu yhteys SSL/TLS:n avulla

Verkkorajapinta **on** tarjottava julkiseen internetiin HTTPS:n kautta. Vaihtoehtoja on useita, esimerkiksi

- SSL/TLS:n automaattisesti sisältävän Docker-isännöinnin käyttäminen
- Nginx-käänteisvälityspalvelimen käyttäminen Let's Encrypt -varmenteen kanssa

Katso ohjeet edellisen vaihtoehdon määrittämiseen kohdasta [Docker Let's Encryptin kanssa](../lets_encrypt/).

Jos aiot käyttää Gramps Webiä vain paikallisverkossasi, voit ohittaa tämän vaiheen.

## Vaihe 3: Käynnistä palvelin

Suorita

```
docker compose up -d
```

Ensimmäisellä käynnistyskerralla sovellus näyttää ohjatun ensikäynnistyksen, jonka avulla voit

- Luoda omistajalle (ylläpitäjäkäyttäjälle) tilin
- Tuoda sukupuun Gramps XML (`.gramps`) -muodossa

## Vaihe 4: Mediatiedostojen lataaminen

Mediatiedostojen lataamiseen on useita vaihtoehtoja.

- Kun käytät samalle palvelimelle kuin Gramps Web tallennettuja tiedostoja, voit liittää hakemiston Docker-säilöön nimetyn taltion käyttämisen sijaan, eli käyttää `/home/server_user/gramps_media/:/app/media`-määritystä `gramps_media:/app/media`-määrityksen sijaan, ja ladata mediatiedostosi sinne.
- Kun käytät [S3:ssa isännöityjä](../s3/) mediatiedostoja, voit käyttää S3 Media Uploader Addon -lisäosaa
- Todennäköisesti kätevin vaihtoehto on käyttää [Gramps Web Synciä](../../administration/sync/).
