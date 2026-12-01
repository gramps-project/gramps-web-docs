---
title: Käyttöliittymän mukauttaminen
description: Gramps Web -käyttöliittymän toiminnan muuttaminen config.js-tiedoston asetuksilla.
---

Gramps Web -käyttöliittymä on JavaScript-sovellus, joka otetaan käyttöön staattisten HTML-, CSS- ja JavaScript-tiedostojen joukkona. Yleensä käyttöliittymä ei tarvitse erityisiä määrityksiä. Joitakin toimintoja voidaan kuitenkin muuttaa määrittämällä sopivat asetukset jakelun juurihakemistossa olevassa `config.js`-tiedostossa.

Tiedoston rakenteen tulee olla seuraavanlainen:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Seuraavat asetusavaimet ovat käytettävissä.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Jos arvo on true, DNA-linkki piilotetaan navigointipalkista.
`hideRegisterLink` | boolean | Jos arvo on true, rekisteröitymislinkki piilotetaan kirjautumissivulta. Tätä tulee käyttää usean puun käyttöönotoissa. Se piilottaa vain linkin; jos rekisteröityminen halutaan estää, määritä `REGISTRATION_DISABLED` [palvelimen määrityksissä](../configuration/), mikä piilottaa linkin myös Gramps Web API:n versiosta 3.26 lähtien.
`loginRedirect` | string | URL-osoite, johon ohjataan, kun et ole kirjautunut sisään ja siirryt mille tahansa muulle sivulle kuin "login" tai "register"
`mapBaseStyleLight` | string | MapLibre-tyylin URL-osoite vaalean teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-tyylin URL-osoite tumman teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-tyylin URL-osoite OpenHistoricalMap-peittotasolle (oletus: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Jos arvo on false, [Wikidatan rakennukset](../../user-guide/map/#wikidata-buildings) -taso poistetaan kartasta (oletus: true)
