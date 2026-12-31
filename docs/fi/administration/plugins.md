---
title: Lisäosat
description: Miten puun omistajat asentavat, päivittävät ja poistavat Gramps Web -lisäosia ja miksi jokaisen käyttäjän on otettava ne käyttöön.
---

Lisäosat laajentavat Gramps Webin lisäominaisuuksilla. [Lisäosaluettelossa](../../plugins/) näet, mitä on saatavilla. Puun omistajat asentavat ne puulleen kohdassa **Asetukset > Lisäosat**.

:::note[Jos et näe Lisäosat-kohtaa asetuksissa]
Palvelimesi ylläpitäjä on voinut [poistaa lisäosat käytöstä](../../install_setup/frontend-config/#plugins). Gramps Webin versioon 26.12.1 asti ne ovat oletusarvoisesti poissa käytöstä, ellei `pluginsEnabled`-asetukseksi ole määritetty arvoa `true`.
:::

## Ennen lisäosan asentamista

Lisäosa toimii sitä käyttävän henkilön käyttöoikeuksilla: se voi lukea, muuttaa ja poistaa kaikkea, mihin kyseisellä henkilöllä on pääsy, myös yksityisiä tietueita.

Lisäosat ovat kolmannen osapuolen ohjelmistoja, jotka on kehitetty Gramps Webistä riippumatta. Gramps Webin ylläpitäjä tarkistaa lisäosan ennen sen ensimmäistä lisäämistä luetteloon, mutta ei jokaista uutta versiota. Asenna vain lisäosia, joihin luotat. Niiden lähdekoodi on linkitetty luettelossa.

## Jokainen käyttäjä ottaa lisäosat käyttöön

Lisäosan asentaminen tekee sen kaikkien puun käyttäjien saataville, mutta se toimii vain niiden käyttäjien kohdalla, jotka hyväksyvät sen. Sinä hyväksyt sen asentamalla sen; kaikkien muiden on otettava **Lataa** käyttöön kohdassa **Asetukset > Lisäosat**.

Tämä valinta koskee yhtä selainta, joten se on tehtävä uudelleen toisella laitteella. Se koskee myös yhtä versiota: lisäosan koodia muuttavan päivityksen jälkeen käyttäjien on otettava **Lataa** uudelleen käyttöön.

Voit lisätä lisäosan sivut päävalikkoon kaikkia varten ottamalla **Näytä valikossa** käyttöön. Käyttäjät, jotka eivät lataa lisäosaa, eivät näe niitä.

## Päivitykset

Uusia versioita ei koskaan asenneta automaattisesti. Kun uusi versio on saatavilla, asennetun lisäosan vieressä näkyvät **Päivitä**-painike ja julkaisutiedot.

Jos jokin versio osoittautuu haitalliseksi, ylläpitäjät voivat vetää sen pois. Gramps Web ei silloin enää lataa sitä, vaan näyttää syyn.

## Jos lisäosa ei lataudu

- **Gramps Webiä ei tarjota HTTPS:n kautta.** Selaimet tarjoavat lisäosan koodin tarkistavan toiminnon vain HTTPS-sivuilla ja `localhost`-osoitteessa, joten lisäosat eivät lataudu osoitteessa kuten `http://192.168.1.10:5055`. Katso [Docker ja Let's Encrypt](../../install_setup/lets_encrypt/) ohjeet HTTPS:n määrittämiseen.
- **Olet kirjautunut ylläpitäjänä.** Lisäosat eivät koskaan toimi Admin-roolilla, jolla on pääsy kaikkiin palvelimen puihin. Ylläpitäjät voivat asentaa lisäosia, mutta niiden käyttämiseen tarvitaan tili, jolla on Owner-rooli tai sitä alempi rooli.
- **Palvelin lähettää Content Security Policy -käytännön.** Sen on [sallittava lisäosat](../../install_setup/frontend-config/#plugins).
