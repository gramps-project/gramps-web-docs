---
title: Gramps Webin käyttöönotto Dockerilla
description: Vaiheittainen opas Gramps Webin isännöimiseen omalla palvelimellasi Docker Composen avulla.
---

Kätevin tapa isännöidä Gramps Webiä omalla palvelimellasi (tai virtuaalipalvelimellasi) on käyttää Docker Composea.

Oletamme, että Docker ja Docker Compose on jo asennettu järjestelmääsi. Voit käyttää isäntäjärjestelmänä Windowsia, Mac OS:ää tai Linuxia. Tuettuihin arkkitehtuureihin kuuluvat x86-64:n (pöytätietokonejärjestelmät) lisäksi myös ARM-järjestelmät, kuten Raspberry Pi, joka voi toimia edullisena mutta riittävän tehokkaana verkkopalvelimena.

:::note
Sinun ei tarvitse asentaa Grampsia palvelimelle, koska se sisältyy Docker-levykuvaan.
:::

## Vaihe 1: Dockerin määritys

Luo palvelimelle uusi tiedosto nimeltä `docker-compose.yml` ja lisää siihen seuraava sisältö: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Tämä luo kuusi nimettyä taltiota varmistaakseen, että kaikki olennaiset tiedot säilyvät säilön uudelleenkäynnistyksen yhteydessä.

Aseta `GRAMPSWEB_BASE_URL` osoitteeseen, josta Gramps Webiin pääsee, esimerkiksi `https://gramps.mydomain.com`. Sitä käytetään sähköpostiviestien, kuten salasanan palautusviestien, linkkien muodostamiseen. Jos haluat lähettää sähköposteja, lisää myös [määrityksessä](../configuration/) kuvatut sähköpostiasetukset.

:::caution
Edellä oleva määritys tuo API:n saataville isäntäkoneen portissa 80 **ilman SSL/TLS-suojausta**. Voit käyttää tätä paikalliseen testaukseen, mutta älä julkaise sitä suoraan internetiin, sillä se on täysin suojaamaton!
:::

## Vaihe 2: Suojatun yhteyden muodostaminen SSL/TLS:llä

Web-API **on** tarjottava julkiseen internetiin HTTPS:n kautta. Vaihtoehtoja on useita, esimerkiksi

- Docker-palvelun käyttäminen, joka sisältää SSL/TLS:n automaattisesti
- Nginx-käänteisvälityspalvelimen käyttäminen Let's Encrypt -varmenteen kanssa

Katso ohjeet ensimmäisen vaihtoehdon määrittämiseen kohdasta [Docker ja Let's Encrypt](../lets_encrypt/).

Jos aiot käyttää Gramps Webiä vain paikallisverkossasi, voit ohittaa tämän vaiheen.

## Vaihe 3: Palvelimen käynnistäminen

Suorita

```
docker compose up -d
```

Ensimmäisellä käynnistyskerralla sovellus näyttää ohjatun ensikäynnistyksen toiminnon, jonka avulla voit

- Luoda tilin omistajakäyttäjälle (ylläpitäjälle)
- Tuoda sukupuun Gramps XML (`.gramps`) -muodossa

## Vaihe 4: Mediatiedostojen lataaminen

Mediatiedostojen lataamiseen on useita vaihtoehtoja.

- Kun käytät tiedostoja, jotka on tallennettu samalle palvelimelle kuin Gramps Web, voit liittää hakemiston Docker-säilöön nimetyn taltion käytön sijaan, eli käyttää `/home/server_user/gramps_media/:/app/media`-määritystä `gramps_media:/app/media`-määrityksen sijaan, ja ladata mediatiedostosi sinne.
- Kun käytät [S3-palvelussa](../s3/) isännöityjä mediatiedostoja, voit käyttää S3 Media Uploader -lisäosaa
- Todennäköisesti kätevin vaihtoehto on käyttää [Gramps Web Synciä](../../administration/sync/).


Translated document in Finnish:
