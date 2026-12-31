---
title: Lisäosien kehittäminen
description: Kuinka kirjoitat, testaat ja julkaiset lisäosan, joka laajentaa Gramps Webiä lisäominaisuuksilla.
---

Lisäosa laajentaa Gramps Webiä esimerkiksi sivuilla, koontinäytön korteilla, sukupuukaavioilla sekä henkilöiden tai paikkojen sivuilla olevilla osioilla muuttamatta itse Gramps Webiä. Se on selaimessa toimiva JavaScript-moduuli, joka toimii puun kanssa [Gramps Web API:n](../backend/api/) kautta kirjautuneen käyttäjän oikeuksilla. Se ei voi lisätä mitään taustajärjestelmään.

:::caution
Lisäosien ohjelmointirajapinta on kokeellinen ja voi vielä muuttua.
:::

## Mistä löydät mitäkin

- [Lisäosamalli](https://github.com/DavidMStraub/gramps-web-plugin-template) – repositorio, josta voit aloittaa; se sisältää koontiversion, tarkistukset sekä esimerkkisivun ja -kortin
- [Lisäosien SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – viite kaikesta, mitä lisäosa voi käyttää
- [Tietojen syöttämisen lisäosa](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – täydellinen esimerkki
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – paikka, jossa lisäosat julkaistaan

## Kirjoita ja testaa lisäosa

1. Luo repositorio [lisäosamallista](https://github.com/DavidMStraub/gramps-web-plugin-template) ja valitse `key` sekä nimi sen README-tiedoston ohjeiden mukaan. Avainta ei voi muuttaa ensimmäisen julkaisun jälkeen.
2. Suorita `npm install` ja `npm run dev`. Tämä julkaisee lisäosan osoitteessa `http://localhost:8002` ja muodostaa sen uudelleen jokaisen muutoksen yhteydessä.
3. Aseta lisäosan osoite [paikallisen Gramps Webin](../frontend/setup/) [`config.js`](../../install_setup/frontend-config/)-tiedostossa ja lataa sivu uudelleen:

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

Gramps Web lataa lisäosan jokaisella sivun latauskerralla ilman, että sitä tarvitsee asentaa. Vain omalla tietokoneellasi olevat osoitteet hyväksytään.

## Julkaise lisäosa

1. Varmista, että repositorio on julkinen, että sillä on GitHubin tunnistama avoimen lähdekoodin lisenssi ja että se sisältää `package-lock.json`-tiedoston.
2. Julkaise GitHub-julkaisu, jonka tunniste on `manifest.json`-tiedoston `version`, kuten `1.0.0` tai `v1.0.0`.
3. Avaa pull request, joka lisää repositoriosi [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins)-projektin `plugins.yaml`-tiedostoon.

Kun ylläpitäjä on tarkistanut ja yhdistänyt sen, puiden omistajat voivat asentaa lisäosan, ja se näkyy [lisäosaluettelossa](../../plugins/) noin vuorokauden kuluessa. Luettelo ottaa nimen ja kuvauksen sekä mahdolliset `translations`-käännökset `manifest.json`-tiedostosta ja linkittää repositorioosi, joten kuvaile README-tiedostossa, mitä lisäosa tekee ja miten sitä käytetään.

### Uudet versiot

Jokainen seuraava GitHub-julkaisu julkaistaan noin tunnin kuluessa ilman uutta pull requestia. Sen julkaisutiedot näytetään puiden omistajille, kun he päivittävät. Esijulkaisuja ei julkaista.

Julkaisu, joka ei muodosta koontiversiota tai jonka tarkistukset epäonnistuvat, ohitetaan eikä sitä yritetä uudelleen, joten korjaa ongelma uudella julkaisulla. `npm run check` suorittaa samat tarkistukset tietokoneellasi.

## Isännöi omia lisäosiasi

Jos haluat tarjota lisäosia vain omalla palvelimellasi, voit esimerkiksi käyttää peilikuvaa: sivustoa, kuten `plugins.grampsweb.org`, jossa on itse valitsemasi lisäosat. Lisäosien repositorioiden on silti oltava julkisia. Katso [gramps-web-pluginsin README-tiedostosta](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror), kuinka voit luoda sellaisen, ja katso [`pluginMirrors`](../../install_setup/frontend-config/#plugins)-kohdasta, kuinka voit käyttää sitä.
