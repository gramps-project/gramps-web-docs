---
title: Käyttöliittymän mukauttaminen
description: Gramps Web -käyttöliittymän toiminnan muuttaminen config.js-tiedoston asetuksilla.
---

Gramps Web -käyttöliittymä on Javascript-sovellus, joka toimitetaan staattisten HTML-, CSS- ja Javascript-tiedostojen kokoelmana. Yleensä käyttöliittymä ei tarvitse erityisiä määrityksiä. Joitakin toimintoja voi kuitenkin muuttaa määrittämällä sopivat asetukset jakelun juurihakemistossa sijaitsevassa `config.js`-tiedostossa.

Tiedoston rakenteen tulisi olla seuraavanlainen:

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

Ota muutos käyttöön suorittamalla `docker compose up -d`. Luo tiedosto ennen tätä: jos sitä ei ole, Docker luo sen nimellä varustetun hakemiston. Jos muokkaat tiedostoa myöhemmin, suorita `docker compose restart grampsweb`.

Seuraavat asetusavaimet ovat käytettävissä.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Jos arvo on true, piilota DNA-linkki navigointipalkista.
`hideRegisterLink` | boolean | Jos arvo on true, piilota rekisteröitymislinkki kirjautumissivulta. Tätä tulisi käyttää usean puun käyttöönotossa. Se piilottaa vain linkin; estääksesi rekisteröitymisen määritä `REGISTRATION_DISABLED` [palvelimen määrityksissä](../configuration/), mikä Gramps Web API:n versiosta 3.26 alkaen piilottaa myös linkin.
`loginRedirect` | string | URL-osoite, johon ohjataan, kun et ole kirjautunut sisään ja siirryt mille tahansa muulle sivulle kuin "login" tai "register"
`mapBaseStyleLight` | string | MapLibre-tyylin URL-osoite vaalean teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-tyylin URL-osoite tumman teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-tyylin URL-osoite OpenHistoricalMap-peittotasolle (oletus: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Jos arvo on false, poista [Wikidata-rakennukset](../../user-guide/map/#wikidata-buildings) -taso kartasta (oletus: true)
`pluginDevUrl` | string | Ladattavan lisäosan osoite [lisäosien kehityksen](../../development/plugins/) aikana. Vain paikalliset osoitteet hyväksytään.
`pluginMirrors` | array | Sivustot, joista lisäosia voi asentaa (oletus: `https://plugins.grampsweb.org`), katso [alla](#plugins)
`pluginsEnabled` | boolean | Jos arvo on false, [lisäosia](../../administration/plugins/) ei voi asentaa eikä ladata (oletus: true)

## Lisäosat

Puiden omistajat voivat asentaa [lisäosia](../../administration/plugins/), ja jokainen käyttäjä päättää, ladataanko ne. Jos haluat poistaa lisäosat käytöstä koko palvelimella, määritä `pluginsEnabled` arvoksi `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Lisäosat asennetaan osoitteesta `https://plugins.grampsweb.org`. Jos haluat käyttää [toista peilipalvelinta](../../development/plugins/#host-your-own-plugins), määritä `pluginMirrors`. Se korvaa oletusarvon, joten ilmoita molemmat, jos haluat säilyttää oletuspalvelimen:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Lisäosat latautuvat vain, jos Gramps Web tarjotaan HTTPS:n kautta tai `localhost`-osoitteessa. Jos verkkopalvelimesi lähettää Content Security Policy -käytännön, sen on sallittava `blob:` direktiivissä `script-src` sekä peilipalvelinten osoitteet direktiivissä `connect-src`.
