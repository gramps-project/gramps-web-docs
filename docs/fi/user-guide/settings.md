---
title: Käyttäjäasetukset
description: Kuinka muutat omaa tiliäsi, salasanaasi, kirjautumistapojasi, kieltäsi, teemaa ja sukupuusi asetuksia Gramps Webissä sekä hankit API-tunnisteen.
---

Käyttäjäasetukset ovat käytettävissä sovelluksen yläpalkin käyttäjäkuvakkeen kautta valitsemalla **Käyttäjäasetukset**. Sivu on järjestetty kokoontaitettaviin osioihin. Muutokset tulevat voimaan heti, ellei toisin mainita.

:::note
Käyttäjäasetukset vaikuttavat vain omaan tiliisi. Asetuksia, jotka vaikuttavat kaikkiin puun käyttäjiin, hallitaan kohdassa [Hallinta-asetukset](../../administration/settings/).
:::

## Tili

Sisältää profiilitietosi, kirjautumistietosi ja tilisi suojauksen.

### Käyttäjätiedot

Näyttää **käyttäjänimesi** ja nykyisen **käyttäjäroolisi** (esim. Vieras, Jäsen, Muokkaaja). Näitä tietoja voi vain lukea.

### Sähköpostin vaihtaminen

Anna uusi sähköpostiosoite ja päivitä tiliisi liitetty osoite napsauttamalla **Lähetä**. Sähköpostiosoitetta käytetään salasanan palauttamiseen ja (jos määritetty) ilmoituksiin.

### Salasanan vaihtaminen

Anna nykyinen salasanasi ja uusi salasana ja napsauta sitten **Lähetä**. Pysyt kirjautuneena nykyisellä laitteella, kun taas istuntosi muilla laitteilla ja selaimilla päättyvät 15 minuutin kuluessa. Jos olet unohtanut nykyisen salasanasi, käytä kirjautumissivun **Unohditko salasanan** -linkkiä.

Tämä osio on piilotettu, jos palvelin sallii kirjautumisen vain ulkoisen palveluntarjoajan kautta (katso [OIDC-todennus](../../install_setup/oidc/)).

### Linkitetyt kirjautumistavat

Jos palvelimesi tarjoaa kertakirjautumisen (katso [OIDC-todennus](../../install_setup/oidc/)), voit linkittää palveluntarjoajan, kuten Googlen tai organisaatiosi kirjautumisen, tilin Gramps Web -tiliisi. Voit sen jälkeen kirjautua kyseisen palveluntarjoajan kautta ja päätyä olemassa olevaan tiliisi rooleinesi ja muokkauksinesi. Tämä osio näkyy vain, kun kertakirjautuminen on käytössä ja palvelin tukee tilien linkittämistä (Gramps Web API 3.24 ja uudemmat).

Linkitä tili napsauttamalla **Linkitä palveluntarjoajan kanssa** ja palveluntarjoajan nimeä, kirjautumalla palveluntarjoajan sivustolla, minkä jälkeen sinut ohjataan takaisin asetuksiisi. Jos et ole kirjautunut äskettäin, sinua pyydetään ensin kirjautumaan uudelleen.

Palveluntarjoajan tili voidaan linkittää vain yhteen Gramps Web -tiliin. Jos näet viestin ”Tämä kirjautuminen on jo linkitetty toiseen tiliin”, se on linkitetty muualle, esimerkiksi tiliin, joka luotiin kirjautuessasi ensimmäisen kerran kyseisen palveluntarjoajan kautta. Ylläpitäjä voi poistaa toisen tilin, minkä jälkeen voit linkittää sen omaan tiliisi.

Poista tilin linkitys napsauttamalla **Poista linkitys**. Jos kyseessä on viimeinen linkitetty kirjautumistapasi, sinun on annettava myös salasanasi, jotta voit kirjautua myöhemmin uudelleen. Jos tilisi luotiin kertakirjautumisen kautta etkä ole koskaan määrittänyt salasanaa, määritä salasana ensin kirjautumissivun **Unohditko salasanan** -toiminnolla (tämä edellyttää, että palvelin voi lähettää sähköposteja). Jos palvelin sallii kirjautumisen vain palveluntarjoajan kautta, viimeisen linkitetyn tilin linkitystä ei voi poistaa.

### Käyttöoikeustunnisteet

Luettelee tunnisteet, jotka antavat muille sovelluksille rajoitetun pääsyn tiliisi, esimerkiksi [Gramps Web Sync -lisäosalle](../../administration/sync/) jokaisella tietokoneellasi. Jos kadotat laitteen tai et enää käytä sovellusta, lopeta sen käyttöoikeus napsauttamalla **Peruuta**.

## Ulkoasu

Hallitsee laitteellesi tallennettuja näyttöasetuksia.

### Kieli

Valitse Gramps Web -käyttöliittymän kieli. Kieliasetus tallennetaan selaimen paikalliseen tallennustilaan, ja se koskee vain nykyistä laitetta.

### Päivämäärämuoto

Valitse, miten päivämäärät näytetään (Gramps Web API 3.27 ja uudemmat). Käytettävissä olevat muodot riippuvat kielestä, joten kielen vaihtaminen palauttaa muodoksi oletusarvon `YYYY-MM-DD`. Jotkin päivämäärät, kuten osoitteiden päivämäärät, näytetään aina oletusmuodossa.

Kielen tavoin päivämäärämuoto koskee vain nykyistä laitetta.

### Teema

Valitse seuraavista:

- **Järjestelmä** – noudattaa käyttöjärjestelmän vaalean/tumman tilan asetusta (oletus)
- **Vaalea** – käytä aina vaaleaa teemaa
- **Tumma** – käytä aina tummaa teemaa

Teema-asetus tallennetaan selaimen paikalliseen tallennustilaan.

### Sukupuun asetukset

#### Sukupuun oletusnäkymä

Määrittää, mikä kaaviotyyppi avataan oletusarvoisesti, kun siirryt [Sukupuu](../tree/) -sivulle. Vaihtoehdot ovat Esipolvikaavio, Jälkeläiskaavio, Tiimalasikaavio, Sukulaisuussuhdekaavio, Viuhkakaavio ja Elinkaaret.

Tämä asetus tallennetaan selaimen paikalliseen tallennustilaan.

## Lisäosat

Jos sukupuusi omistaja on asentanut [lisäosia](../../administration/plugins/), ne näkyvät kohdassa **Asetukset > Lisäosat**. Lisäosa suoritetaan puolestasi vasta, kun otat **Lataa**-asetuksen käyttöön erikseen jokaisessa selaimessa. Lisäosa voi sen jälkeen nähdä ja muuttaa kaiken, minkä sinäkin voit.

## Kehittäjän työkalut

### API-tunniste

Kopioi nykyisen istuntosi tunnisteen leikepöydälle. Tunnistetta voidaan käyttää suoraan REST API:n todentamiseen, esimerkiksi Gramps Web -esiintymäsi tarjoamassa vuorovaikutteisessa Swagger-käyttöliittymässä osoitteessa `/api/swagger-ui`.

Avaa Swagger-käyttöliittymä uudessa välilehdessä napsauttamalla **Käynnistä Swagger**, jolloin istuntosi on jo käytettävissä.

:::note
Istuntotunniste on lyhytkestoinen. Kopioi se juuri ennen sen käyttöä Swaggerissa, sillä se saattaa vanhentua.
:::
