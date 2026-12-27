---
title: Lisäosien kehittäminen
description: Kuinka kirjoittaa, testata ja julkaista lisäosa, joka laajentaa Gramps Webiä uusilla ominaisuuksilla.
---

Lisäosa laajentaa Gramps Webiä esimerkiksi sivuilla ja koontinäytön korteilla muuttamatta itse Gramps Webiä. Se on selaimessa toimiva JavaScript-moduuli, joka toimii puun kanssa [Gramps Web API:n](../backend/api/) kautta kirjautuneen käyttäjän oikeuksilla. Se ei voi lisätä mitään taustajärjestelmään.

:::caution
Lisäosien ohjelmointirajapinta on kokeellinen ja saattaa vielä muuttua.
:::

## Mistä löydät mitäkin

- [Lisäosamalli](https://github.com/DavidMStraub/gramps-web-plugin-template) – repositorio, josta voit aloittaa; sisältää koonnin, tarkistukset sekä esimerkkisivun ja -kortin
- [Lisäosien SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – viite kaikesta, mitä lisäosa voi käyttää
- [Tietojen syöttämisen lisäosa](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – täydellinen esimerkki
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – paikka, jossa lisäosat julkaistaan

## Lisäosan kirjoittaminen ja testaaminen

1. Luo repositorio [lisäosamallista](https://github.com/DavidMStraub/gramps-web-plugin-template) ja valitse `key` sekä nimi sen README-tiedoston ohjeiden mukaisesti. Avainta ei voi muuttaa ensimmäisen julkaisun jälkeen.
2. Suorita `npm install` ja `npm run dev`. Tämä tarjoaa lisäosan osoitteessa `http://localhost:8002` ja rakentaa sen uudelleen jokaisen muutoksen yhteydessä.
3. Aseta [paikallisen Gramps Webin](../frontend/setup/) [`config.js`-tiedostossa](../../install_setup/frontend-config/) lisäosan osoite ja lataa sivu uudelleen:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web lataa lisäosan jokaisen sivulatauksen yhteydessä asentamatta sitä. Vain omalla tietokoneellasi olevat osoitteet hyväksytään.

## Lisäosan julkaiseminen

1. Varmista, että repositorio on julkinen, sillä on GitHubin tunnistama avoimen lähdekoodin lisenssi ja se sisältää tiedoston `package-lock.json`.
2. Julkaise GitHub-julkaisu, jonka tunniste on `manifest.json`-tiedoston `version`-arvo, esimerkiksi `1.0.0` tai `v1.0.0`.
3. Avaa pull request, joka lisää repositoriosi [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins)-projektin `plugins.yaml`-tiedostoon.

Kun ylläpitäjä on tarkistanut sen ja yhdistänyt muutokset, puiden omistajat voivat asentaa lisäosan, ja se näkyy [lisäosien luettelossa](../../plugins/) noin päivän kuluessa. Luettelo ottaa nimen ja kuvauksen `manifest.json`-tiedostosta ja linkittää repositorioosi, joten kuvaile README-tiedostossa, mitä lisäosa tekee ja miten sitä käytetään.

### Uudet versiot

Jokainen seuraava GitHub-julkaisu julkaistaan noin tunnin kuluessa ilman uutta pull requestia. Sen julkaisutiedot näytetään puiden omistajille, kun he päivittävät. Esijulkaisuja ei julkaista.

Julkaisu, jota ei voi rakentaa tai joka ei läpäise tarkistuksia, ohitetaan eikä sitä yritetä uudelleen, joten korjaa ongelma uudella julkaisulla. `npm run check` suorittaa samat tarkistukset tietokoneellasi.

## Omien lisäosien isännöinti

Jos haluat tarjota lisäosia vain omalla palvelimellasi, voit esimerkiksi käyttää peiliä: sivustoa, kuten `plugins.grampsweb.org`, jossa on valitsemasi lisäosat. Lisäosien repositorioiden on silti oltava julkisia. Katso [gramps-web-plugins-projektin README-tiedostosta](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror), miten sellainen luodaan, ja [`pluginMirrors`-asetuksesta](../../install_setup/frontend-config/#plugins), miten sitä käytetään.
