---
title: Käyttäjäasetukset
description: Kuinka voit muuttaa omaa tiliäsi, salasanaasi, kirjautumistapojasi, kieltäsi, teemaa ja sukupuusi asetuksia Gramps Webissä sekä hankkia API-tunnuksen.
---

Käyttäjäasetukset ovat käytettävissä sovelluksen yläpalkin käyttäjäkuvakkeen kautta valitsemalla **Käyttäjäasetukset**. Sivu on järjestetty kutistettaviin osioihin. Muutokset tulevat voimaan heti, ellei toisin mainita.

:::note
Käyttäjäasetusten muutokset vaikuttavat vain omaan tiliisi. Kaikkiin puun käyttäjiin vaikuttavia asetuksia hallitaan kohdassa [Hallinta-asetukset](../../administration/settings/).
:::

## Tili

Sisältää profiilitietosi, tunnistetietosi ja tilisi suojauksen.

### Käyttäjätiedot

Näyttää **käyttäjänimesi** ja nykyisen **käyttäjäroolisi** (esim. Vieras, Jäsen, Muokkaaja). Näitä tietoja voi vain lukea.

### Sähköpostin vaihtaminen

Anna uusi sähköpostiosoite ja päivitä tiliisi liitetty osoite napsauttamalla **Lähetä**. Sähköpostiosoitetta käytetään salasanan palauttamiseen ja (jos määritetty) ilmoituksiin.

### Salasanan vaihtaminen

Anna nykyinen salasanasi ja uusi salasana ja napsauta sitten **Lähetä**. Pysyt kirjautuneena nykyisellä laitteella, mutta istuntosi muilla laitteilla ja selaimilla päättyvät 15 minuutin kuluessa. Jos olet unohtanut nykyisen salasanasi, käytä kirjautumissivun **Unohditko salasanan?** -linkkiä.

Tämä osio on piilotettu, jos palvelin sallii kirjautumisen vain ulkoisen palveluntarjoajan kautta (katso [OIDC-todennus](../../install_setup/oidc/)).

### Linkitetyt kirjautumistavat

Jos palvelimesi tarjoaa kertakirjautumisen (katso [OIDC-todennus](../../install_setup/oidc/)), voit linkittää palveluntarjoajan, kuten Googlen tai organisaatiosi kirjautumisen, tilin Gramps Web -tiliisi. Tämän jälkeen voit kirjautua kyseisen palveluntarjoajan kautta ja päätyä olemassa olevaan tiliisi rooleinesi ja muokkauksinesi. Tämä osio näkyy vain, kun kertakirjautuminen on käytössä ja palvelin tukee linkittämistä (Gramps Web API 3.24 ja uudemmat).

Linkitä tili napsauttamalla **Linkitä palveluntarjoajaan** ja palveluntarjoajan nimeä, kirjautumalla palveluntarjoajan palveluun, minkä jälkeen sinut ohjataan takaisin asetuksiisi. Jos et ole kirjautunut äskettäin, sinua pyydetään ensin kirjautumaan uudelleen.

Palveluntarjoajan tili voidaan linkittää vain yhteen Gramps Web -tiliin. Jos näet ilmoituksen ”Tämä kirjautuminen on jo linkitetty toiseen tiliin”, se on linkitetty muualle, esimerkiksi tiliin, joka luotiin kirjautuessasi ensimmäisen kerran kyseisen palveluntarjoajan kautta. Ylläpitäjä voi poistaa kyseisen toisen tilin, minkä jälkeen voit linkittää palveluntarjoajan tilin omaasi.

Poista tilin linkitys napsauttamalla **Poista linkitys**. Jos se on viimeinen linkitetty kirjautumistapasi, sinun on myös annettava salasanasi, jotta voit edelleen kirjautua sisään sen jälkeen. Jos tilisi luotiin kertakirjautumisen kautta etkä ole koskaan määrittänyt salasanaa, määritä salasana ensin kirjautumissivun **Unohditko salasanan?** -toiminnolla (tämä edellyttää, että palvelin voi lähettää sähköposteja). Jos palvelin sallii kirjautumisen vain palveluntarjoajan kautta, viimeisen linkitetyn tilin linkitystä ei voi poistaa.

## Ulkoasu

Hallitsee laitteeseesi tallennettuja näyttöasetuksia.

### Kieli

Valitse Gramps Web -käyttöliittymän kieli. Kieliasetus tallennetaan selaimen paikalliseen tallennustilaan, ja se koskee vain nykyistä laitetta.

### Teema

Valitse jokin seuraavista:

- **Järjestelmä** – noudattaa käyttöjärjestelmän vaalean/tumman tilan asetusta (oletus)
- **Vaalea** – käyttää aina vaaleaa teemaa
- **Tumma** – käyttää aina tummaa teemaa

Teema-asetus tallennetaan selaimen paikalliseen tallennustilaan.

### Sukupuun asetukset

#### Sukupuun oletusnäkymä

Määrittää, mikä kaaviotyyppi avautuu oletusarvoisesti, kun siirryt [Sukupuu](../tree/) -sivulle. Vaihtoehtoja ovat Esipolvikaavio, Jälkeläiskaavio, Tiimalasikaavio, Sukulaisuussuhdekaavio, Viuhkakaavio ja Elinajat.

Tämä asetus tallennetaan selaimen paikalliseen tallennustilaan.

## Kehittäjätyökalut

### API-tunnus

Kopioi nykyisen istuntotunnuksesi leikepöydälle. Tunnusta voidaan käyttää suoraan REST API:n todentamiseen esimerkiksi Gramps Web -instanssisi tarjoamassa interaktiivisessa Swagger-käyttöliittymässä osoitteessa `/api/swagger-ui`.

Avaa Swagger-käyttöliittymä uudessa välilehdessä napsauttamalla **Käynnistä Swagger**. Istuntosi on siellä jo käytettävissä.

:::note
Istuntotunnus on lyhytkestoinen. Kopioi se välittömästi ennen kuin käytät sitä Swaggerissa, sillä se saattaa vanhentua.
:::
