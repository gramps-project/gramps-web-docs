---
title: Lisäosat
description: Miten puun omistajat asentavat, päivittävät ja poistavat Gramps Web -lisäosia ja miksi jokaisen käyttäjän on otettava ne käyttöön.
---

Lisäosat laajentavat Gramps Webin ominaisuuksia. [Lisäosaluettelosta](../../plugins/) näet, mitä on saatavilla. Puun omistajat asentavat ne puulleen kohdassa **Asetukset > Lisäosat**.

:::note[Lisäosat on otettava käyttöön palvelimella]
Lisäosat ovat oletuksena poissa käytöstä. Jos et näe **Lisäosat**-kohtaa asetuksissa, palvelimesi ylläpitäjän on ensin määritettävä [`pluginsEnabled`](../../install_setup/frontend-config/#plugins). Tämä edellyttää Gramps Webin versiota 26.12.0 tai uudempaa.
:::

## Ennen lisäosan asentamista

Lisäosa toimii sitä käyttävän henkilön käyttöoikeuksilla: se voi lukea, muuttaa ja poistaa mitä tahansa, mihin sinulla on oikeus, myös yksityisiä tietueita.

Lisäosat ovat kolmannen osapuolen ohjelmistoja, jotka on kehitetty Gramps Webistä riippumatta. Gramps Webin ylläpitäjä tarkistaa lisäosan ennen sen ensimmäistä lisäämistä luetteloon, mutta ei tarkista jokaista uutta versiota. Asenna vain lisäosia, joihin luotat; niiden lähdekoodi on linkitetty luettelossa.

## Jokainen käyttäjä ottaa lisäosat käyttöön

Lisäosan asentaminen tuo sen kaikkien puun käyttäjien saataville, mutta se toimii vain käyttäjillä, jotka hyväksyvät sen käytön. Hyväksyt sen asentamalla sen; kaikkien muiden on otettava **Lataa** käyttöön kohdassa **Asetukset > Lisäosat**.

Tämä valinta koskee yhtä selainta, joten se on tehtävä uudelleen toisella laitteella. Se koskee myös yhtä versiota: lisäosan koodia muuttavan päivityksen jälkeen käyttäjien on otettava **Lataa** uudelleen käyttöön.

Jos haluat lisätä lisäosan sivut kaikkien käyttäjien päävalikkoon, ota **Näytä valikossa** käyttöön. Käyttäjät, jotka eivät lataa lisäosaa, eivät näe niitä.

## Päivitykset

Uusia versioita ei koskaan asenneta automaattisesti. Kun uusi versio on saatavilla, asennetun lisäosan vieressä näkyvät **Päivitä**-painike ja julkaisutiedot.

Jos jokin versio osoittautuu haitalliseksi, ylläpitäjät voivat vetää sen pois. Gramps Web ei tällöin enää lataa sitä, vaan näyttää sen sijaan syyn.

## Jos lisäosa ei lataudu

- **Gramps Webiä ei tarjota HTTPS:n kautta.** Selaimet tarjoavat lisäosan koodin tarkistavan toiminnon vain HTTPS-sivuilla ja `localhost`-osoitteessa, joten lisäosat eivät lataudu esimerkiksi osoitteessa `http://192.168.1.10:5055`. Katso [Docker ja Let's Encrypt](../../install_setup/lets_encrypt/) yhdestä tavasta ottaa HTTPS käyttöön.
- **Olet kirjautunut järjestelmänvalvojana.** Lisäosat eivät koskaan toimi Admin-roolilla, jolla on pääsy palvelimen kaikkiin puihin. Järjestelmänvalvojat voivat asentaa lisäosia, mutta niiden käyttämiseen tarvitaan Owner-roolin tai sitä alemman roolin tili.
- **Palvelin lähettää Content Security Policyn.** Sen on [sallittava lisäosat](../../install_setup/frontend-config/#plugins).
