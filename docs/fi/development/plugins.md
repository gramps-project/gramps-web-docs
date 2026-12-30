---
title: Lisäosien kehittäminen
description: Lisäosan kirjoittaminen, testaaminen ja julkaiseminen Gramps Webiä laajentavien lisäominaisuuksien lisäämiseksi.
---

Lisäosa laajentaa Gramps Webiä esimerkiksi sivuilla ja koontinäyttökorteilla muuttamatta itse Gramps Webiä. Se on selaimessa suoritettava JavaScript-moduuli, joka toimii puun kanssa [Gramps Web API:n](../backend/api/) kautta kirjautuneen käyttäjän oikeuksilla. Se ei voi lisätä mitään taustajärjestelmään.

:::caution
Lisäosien ohjelmointirajapinta on kokeellinen ja voi vielä muuttua.
:::

## Mistä löydät mitäkin

- [Lisäosamalli](https://github.com/DavidMStraub/gramps-web-plugin-template) – repositorio, josta voit aloittaa; se sisältää koonnin, tarkistukset sekä esimerkkisivun ja -kortin
- [Lisäosien SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – viite kaikesta, mitä lisäosa voi käyttää
- [Tietojen syöttämisen lisäosa](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – täydellinen esimerkki
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – paikka, jossa lisäosat julkaistaan

## Lisäosan kirjoittaminen ja testaaminen

1. Luo repositorio [lisäosamallista](https://github.com/DavidMStraub/gramps-web-plugin-template) ja valitse `key` sekä nimi sen README-tiedoston ohjeiden mukaisesti. Avainta ei voi muuttaa ensimmäisen julkaisun jälkeen.
2. Suorita `npm install` ja `npm run dev`. Tämä tarjoaa lisäosan osoitteessa `http://localhost:8002` ja rakentaa sen uudelleen jokaisen muutoksen yhteydessä.
3. Aseta [paikallisen Gramps Webin](../frontend/setup/) [`config.js`](../../install_setup/frontend-config/)-tiedostossa lisäosan osoite ja lataa sivu uudelleen:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web lataa lisäosan tällöin jokaisen sivulatauksen yhteydessä ilman asennusta. Vain omalla tietokoneellasi olevat osoitteet hyväksytään.

## Lisäosan julkaiseminen

1. Varmista, että repositorio on julkinen, että sillä on GitHubin tunnistama avoimen lähdekoodin lisenssi ja että se sisältää `package-lock.json`-tiedoston.
2. Julkaise GitHub-julkaisu, jonka tunniste on `manifest.json`-tiedoston `version`, kuten `1.0.0` tai `v1.0.0`.
3. Avaa pull request, joka lisää repositoriosi [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins)-projektin `plugins.yaml`-tiedostoon.

Kun ylläpitäjä on tarkistanut ja yhdistänyt sen, puun omistajat voivat asentaa lisäosan, ja se näkyy [lisäosaluettelossa](../../plugins/) noin päivän kuluessa. Luettelo ottaa nimen ja kuvauksen sekä mahdolliset `translations`-käännökset `manifest.json`-tiedostosta ja linkittää repositorioosi, joten kuvaile README-tiedostossa, mitä lisäosa tekee ja miten sitä käytetään.

### Uudet versiot

Jokainen myöhempi GitHub-julkaisu julkaistaan noin tunnin kuluessa ilman uutta pull requestia. Sen julkaisutiedot näytetään puun omistajille heidän päivittäessään. Esijulkaisuja ei julkaista.

Julkaisu, jota ei voida rakentaa tai joka ei läpäise tarkistuksia, ohitetaan eikä sitä yritetä uudelleen, joten korjaa ongelma uudella julkaisulla. `npm run check` suorittaa samat tarkistukset tietokoneellasi.

## Omien lisäosien isännöinti

Jos haluat tarjota lisäosia vain omalla palvelimellasi, voit esimerkiksi käyttää peilipalvelua: sivustoa, kuten `plugins.grampsweb.org`, jossa on valitsemasi lisäosat. Lisäosien repositorioiden on silti oltava julkisia. Katso [gramps-web-plugins-projektin README-tiedostosta](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror), miten sellainen luodaan, ja [`pluginMirrors`](../../install_setup/frontend-config/#plugins)-kohdasta, miten sitä käytetään.
