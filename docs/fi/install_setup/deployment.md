---
title: Gramps Webin käyttöönotto Dockerilla
description: Vaiheittainen opas Gramps Webin isännöintiin omalla palvelimellasi Docker Composen avulla.
---

Kätevin tapa isännöidä Gramps Webiä omalla palvelimellasi (tai virtuaalipalvelimellasi) on käyttää Docker Composea.

Oletamme, että Docker ja Docker Compose on jo asennettu järjestelmääsi. Voit käyttää isäntäjärjestelmänä Windowsia, Mac OS:ää tai Linuxia. Tuettuihin arkkitehtuureihin kuuluvat x86-64:n (pöytäjärjestelmät) lisäksi myös ARM-järjestelmät, kuten Raspberry Pi, joka voi toimia edullisena mutta riittävän tehokkaana verkkopalvelimena.

:::note
Palvelimelle ei tarvitse asentaa Grampsia, koska se sisältyy Docker-levykuvaan.
:::

## Vaihe 1: Dockerin määritys

Luo palvelimelle uusi tiedosto nimeltä `docker-compose.yml` ja lisää siihen seuraava sisältö: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Tämä luo kuusi nimettyä taltiota varmistaakseen, että kaikki olennaiset tiedot säilyvät säilön uudelleenkäynnistyksen yhteydessä.

:::note
Jos muokkaat tätä tiedostoa tai käytät jotakin muuta säilöalustaa, säilytä kaikki kolme palvelua: verkkopalvelin, Celery-työntekijä ja Redis (tai Valkey).
Työntekijä suorittaa pitkiä tehtäviä, kuten tuonteja, hakemistojen luontia ja raportteja, ja tarvitsee saman määrityksen ja samat taltiot kuin verkkopalvelin.
Vain verkkopalvelinsäilön käyttäminen tuotannossa ei ole tuettua, ja `CELERY_CONFIG`-asetuksen määrittäminen ilman käynnissä olevaa työntekijää jättää tehtävät jumiin jonoon.
:::

Aseta `GRAMPSWEB_BASE_URL` osoitteeseen, josta Gramps Webiin pääsee, esimerkiksi `https://gramps.mydomain.com`. Sitä käytetään sähköpostiviestien, kuten salasanan palautusviestien, linkkien muodostamiseen. Jos haluat lähettää sähköposteja, lisää myös [määrityksessä](../configuration/) kuvatut sähköpostiasetukset.

:::caution
Edellä kuvattu määritys asettaa API:n saataville isäntäkoneen portissa 80 **ilman SSL/TLS-suojausta**. Voit käyttää tätä paikalliseen testaukseen, mutta älä altista sitä suoraan internetiin, sillä se on täysin suojaamaton!
:::

## Vaihe 2: Suojattu käyttö SSL/TLS:n avulla

Verkko-API **on** tarjottava julkiseen internetiin HTTPS:n kautta. Vaihtoehtoja on useita, esimerkiksi

- Käyttämällä Docker-isännöintiä, joka sisältää SSL/TLS:n automaattisesti
- Käyttämällä Nginx-käänteisvälityspalvelinta Let's Encrypt -varmenteen kanssa

Katso kohdasta [Docker ja Let's Encrypt](../lets_encrypt/), miten jälkimmäinen määritetään.

Jos aiot käyttää Gramps Webiä vain paikallisverkossasi, voit ohittaa tämän vaiheen.

## Vaihe 3: Palvelimen käynnistäminen

Suorita

```
docker compose up -d
```

Ensimmäisellä käynnistyskerralla sovellus näyttää ohjatun ensikäynnistyksen, jonka avulla voit

- Luoda tilin omistaja- (ylläpitäjä)käyttäjälle
- Tuoda sukupuun Gramps XML (`.gramps`) -muodossa

## Vaihe 4: Mediatiedostojen lataaminen

Mediatiedostojen lataamiseen on useita vaihtoehtoja.

- Kun käytät samalla palvelimella kuin Gramps Web tallennettuja tiedostoja, voit liittää hakemiston Docker-säilöön nimetyn taltion käyttämisen sijaan eli `/home/server_user/gramps_media/:/app/media``gramps_media:/app/media`-määrityksen sijaan ja ladata mediatiedostosi sinne.
- Kun käytät [S3:ssa isännöityjä](../s3/) mediatiedostoja, voit käyttää S3 Media Uploader -lisäosaa
- Kiistatta kätevin vaihtoehto on käyttää [Gramps Web Synciä](../../administration/sync/).
