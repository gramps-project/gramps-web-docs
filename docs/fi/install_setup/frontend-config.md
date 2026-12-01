---
title: Käyttöliittymän mukauttaminen
---

Gramps Web -käyttöliittymä on Javascript-sovellus, joka otetaan käyttöön staattisten HTML-, CSS- ja Javascript-tiedostojen kokonaisuutena. Yleensä käyttöliittymä ei tarvitse erityisiä määrityksiä. Joitakin toimintoja voi kuitenkin muuttaa määrittämällä sopivat asetukset jakelun juuressa sijaitsevassa `config.js`-tiedostossa.

Tiedoston rakenteen tulisi olla seuraava:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Seuraavat asetusavaimet ovat käytettävissä.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Jos arvo on true, DNA-linkki piilotetaan navigointipalkista.
`hideRegisterLink` | boolean | Jos arvo on true, rekisteröitymislinkki piilotetaan kirjautumissivulta. Tätä tulisi käyttää usean sukupuun käyttöönotossa. Se piilottaa vain linkin; jos haluat estää rekisteröitymisen, määritä `REGISTRATION_DISABLED` [palvelimen määrityksissä](../configuration/), mikä piilottaa linkin myös Gramps Web API:n versiosta 3.26 alkaen.
`loginRedirect` | string | URL-osoite, johon uudelleenohjataan, kun et ole kirjautunut sisään ja siirryt mille tahansa muulle sivulle kuin sivulle "login" tai "register"
`mapBaseStyleLight` | string | MapLibre-tyylin URL-osoite vaalean teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | MapLibre-tyylin URL-osoite tumman teeman pohjakartalle (oletus: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | MapLibre-tyylin URL-osoite OpenHistoricalMap-peittokuvatasolle (oletus: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Jos arvo on false, [Wikidatan rakennukset](../../user-guide/map/#wikidata-buildings) -taso poistetaan kartasta (oletus: true)
