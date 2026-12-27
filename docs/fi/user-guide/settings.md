---
title: Käyttäjäasetukset
description: Näin muutat omaa tiliäsi, salasanaasi, kirjautumistapojasi, kieltäsi, teemaa ja sukupuuasetuksiasi Gramps Webissä sekä hankit API-tunnuksen.
---

Käyttäjäasetukset ovat käytettävissä yläpalkin käyttäjäkuvakkeen kautta valitsemalla **Käyttäjäasetukset**. Sivu on järjestetty kokoon taittuviin osioihin. Muutokset tulevat voimaan heti, ellei toisin mainita.

:::note
Käyttäjäasetukset vaikuttavat vain omaan tiliisi. Sukupuun kaikkiin käyttäjiin vaikuttavia asetuksia hallitaan kohdassa [Hallinta-asetukset](../../administration/settings/).
:::

## Tili

Sisältää profiilitietosi, tunnistetietosi ja tilisi suojauksen.

### Käyttäjätiedot

Näyttää **käyttäjänimesi** ja nykyisen **käyttäjäroolisi** (esim. Vieras, Jäsen, Muokkaaja). Näitä tietoja voi vain lukea.

### Sähköpostin vaihtaminen

Anna uusi sähköpostiosoite ja päivitä tiliisi liitetty osoite napsauttamalla **Lähetä**. Sähköpostiosoitetta käytetään salasanan palauttamiseen ja (jos määritetty) ilmoituksiin.

### Salasanan vaihtaminen

Anna nykyinen salasanasi ja uusi salasana ja napsauta sitten **Lähetä**. Pysyt kirjautuneena nykyisellä laitteella, kun taas istuntosi muilla laitteilla ja selaimilla päättyvät 15 minuutin kuluessa. Jos olet unohtanut nykyisen salasanasi, käytä kirjautumissivulla olevaa **Unohditko salasanan** -linkkiä.

Tämä osio on piilotettu, jos palvelin sallii kirjautumisen vain ulkoisen palveluntarjoajan kautta (katso [OIDC-todennus](../../install_setup/oidc/)).

### Linkitetyt kirjautumistavat

Jos palvelimesi tarjoaa kertakirjautumisen (katso [OIDC-todennus](../../install_setup/oidc/)), voit linkittää palveluntarjoajan, kuten Googlen tai organisaatiosi kirjautumisen, tilin Gramps Web -tiliisi. Tämän jälkeen voit kirjautua kyseisellä palveluntarjoajalla ja siirtyä olemassa olevaan tiliisi säilyttäen roolisi ja tekemäsi muokkaukset. Tämä osio näkyy vain, kun kertakirjautuminen on käytössä ja palvelin tukee linkittämistä (Gramps Web API 3.24 ja uudemmat).

Linkitä tili napsauttamalla **Linkitä palveluntarjoajalla** ja palveluntarjoajan nimeä, kirjautumalla palveluntarjoajan sivustolla, minkä jälkeen sinut ohjataan takaisin asetuksiisi. Jos et ole kirjautunut äskettäin, sinua pyydetään ensin kirjautumaan uudelleen.

Palveluntarjoajan tili voidaan linkittää vain yhteen Gramps Web -tiliin. Jos näet ilmoituksen ”Tämä kirjautuminen on jo linkitetty toiseen tiliin”, se on linkitetty muualla, esimerkiksi tiliin, joka luotiin, kun kirjauduit ensimmäisen kerran kyseisellä palveluntarjoajalla. Ylläpitäjä voi poistaa kyseisen toisen tilin, minkä jälkeen voit linkittää sen omaan tiliisi.

Poista tilin linkitys napsauttamalla **Poista linkitys**. Jos kyseessä on viimeinen linkitetty kirjautumistapasi, sinun on myös annettava salasanasi, jotta voit edelleen kirjautua sisään sen jälkeen. Jos tilisi luotiin kertakirjautumisella etkä ole koskaan määrittänyt salasanaa, määritä salasana ensin kirjautumissivulla käyttämällä **Unohditko salasanan** -toimintoa (tämä edellyttää, että palvelin lähettää sähköposteja). Jos palvelin sallii kirjautumisen vain palveluntarjoajan kautta, viimeisen linkitetyn tilin linkitystä ei voi poistaa.

## Ulkoasu

Määrittää laitteeseesi tallennetut näyttöasetukset.

### Kieli

Valitse Gramps Web -käyttöliittymän kieli. Kieliasetus tallennetaan selaimen paikalliseen tallennustilaan, ja se koskee vain nykyistä laitetta.

### Teema

Valitse jokin seuraavista:

- **Järjestelmän mukaan** – noudattaa käyttöjärjestelmän vaalean/tumman teeman asetusta (oletus)
- **Vaalea** – käyttää aina vaaleaa teemaa
- **Tumma** – käyttää aina tummaa teemaa

Teema-asetus tallennetaan selaimen paikalliseen tallennustilaan.

### Sukupuun asetukset

#### Sukupuun oletusnäkymä

Määrittää, mikä kaaviotyyppi avautuu oletusarvoisesti, kun siirryt [Sukupuu](../tree/) -sivulle. Vaihtoehdot ovat Esipolvikaavio, Jälkeläiskaavio, Tiimalasikaavio, Sukulaisuussuhdekaavio, Viuhkakaavio ja Elinajat.

Tämä asetus tallennetaan selaimen paikalliseen tallennustilaan.

## Lisäosat

Jos sukupuusi omistaja on asentanut [lisäosia](../../administration/plugins/), ne näkyvät kohdassa **Asetukset > Lisäosat**. Lisäosa suoritetaan puolestasi vasta, kun otat **Lataa**-asetuksen käyttöön erikseen kussakin selaimessa. Sen jälkeen se voi nähdä ja muuttaa kaiken, minkä sinäkin voit.

## Kehittäjän työkalut

### API-tunnus

Kopioi nykyisen istuntotunnuksesi leikepöydälle. Tunnusta voidaan käyttää suoraan REST-sovellusliittymään todentamiseen, esimerkiksi Gramps Web -instanssisi tarjoamassa vuorovaikutteisessa Swagger-käyttöliittymässä osoitteessa `/api/swagger-ui`.

Avaa Swagger-käyttöliittymä uudessa välilehdessä napsauttamalla **Käynnistä Swagger**. Istuntosi on tällöin jo käytettävissä.

:::note
Istuntotunnus on lyhytkestoinen. Kopioi se juuri ennen sen käyttöä Swaggerissa, sillä se saattaa vanhentua.
:::
