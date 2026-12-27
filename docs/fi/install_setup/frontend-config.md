---
title: Käyttöliittymän mukauttaminen
description: Gramps Web -käyttöliittymän toiminnan muuttaminen config.js-tiedoston asetuksilla.
---

Gramps Web -käyttöliittymä on JavaScript-sovellus, joka toimitetaan staattisten HTML-, CSS- ja JavaScript-tiedostojen joukkona. Yleensä käyttöliittymä ei tarvitse erityisiä asetuksia. Joitakin toimintoja voi kuitenkin muuttaa määrittämällä sopivat asetukset jakelun juurihakemistossa sijaitsevassa `config.js`-tiedostossa.

Tiedoston rakenteen pitäisi olla seuraava:

```javascript
window.grampsjsConfig = {
    option: value
}
```

[Docker Compose -pohjaisessa käyttöönotossa](../deployment/) luo `config.js`-tiedosto `docker-compose.yml`-tiedoston viereen. Liitä se sitten lisäämällä alla oleva viimeinen rivi `grampsweb:`-lohkon `volumes:`-osioon:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Ota muutos käyttöön suorittamalla `docker compose up -d`. Luo tiedosto ennen tätä: jos tiedostoa ei ole, Docker luo sen sijaan samannimisen hakemiston. Jos muokkaat tiedostoa myöhemmin, suorita `docker compose restart grampsweb`.

Seuraavat asetusavaimet ovat käytettävissä.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Jos arvo on true, piilota DNA-linkki navigointipalkista.
`hideRegisterLink` | boolean | Jos arvo on true, piilota rekisteröitymislinkki kirjautumissivulta. Tätä pitäisi käyttää usean puun käyttöönotoissa. Se piilottaa vain linkin; estä rekisteröityminen määrittämällä `REGISTRATION_DISABLED` [palvelimen asetuksissa](../configuration/). Gramps Web API 3.26:sta alkaen tämä piilottaa myös linkin.
`loginRedirect` | string | URL-osoite, johon uudelleenohjataan, kun et ole kirjautunut sisään ja siirryt mille tahansa muulle sivulle kuin "login" tai "register"
`mapBaseStyleLight` | string | MapLibre-tyylin URL-osoite vaalean teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-tyylin URL-osoite tumman teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-tyylin URL-osoite OpenHistoricalMap-peittotasolle (oletus: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Jos arvo on false, poista [Wikidatan rakennukset](../../user-guide/map/#wikidata-buildings) kartalta (oletus: true)
`pluginDevUrl` | string | Ladattavan lisäosan osoite [lisäosaa kehitettäessä](../../development/plugins/). Vain paikalliset osoitteet hyväksytään.
`pluginMirrors` | array | Sivustot, joista lisäosia voi asentaa (oletus: `https://plugins.grampsweb.org`), katso [alla](#plugins)
`pluginsEnabled` | boolean | Jos arvo on true, puun omistajat voivat asentaa [lisäosia](../../administration/plugins/) (oletus: false)

## Lisäosat

Jos haluat puun omistajien voivan asentaa [lisäosia](../../administration/plugins/), määritä `pluginsEnabled`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

Lisäosat asennetaan osoitteesta `https://plugins.grampsweb.org`. Jos haluat käyttää [toista peilipalvelinta](../../development/plugins/#host-your-own-plugins), määritä `pluginMirrors`. Se korvaa oletusarvon, joten ilmoita molemmat, jos haluat säilyttää oletuksen:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Lisäosat latautuvat vain, jos Gramps Web toimitetaan HTTPS:n kautta tai `localhost`-osoitteessa. Jos verkkopalvelimesi lähettää Content Security Policy -käytännön, sen on sallittava `blob:` direktiivissä `script-src` sekä peilipalvelinten osoitteet direktiivissä `connect-src`.
