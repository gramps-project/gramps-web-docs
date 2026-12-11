---
title: Tekoälyavustajan käyttäminen
description: Gramps Webin tekoälyavustajalle esitettävät kysymykset sukupuustasi tai Gramps Webin käytöstä sekä muutosehdotusten pyytäminen.
---

Gramps Webin **Avustaja**-näkymä (jos se on käytössä asennuksessasi) tarjoaa pääsyn tekoälyavustajaan, joka vastaa sukupuusi kysymyksiin – sekä Gramps Webin käyttöä koskeviin kysymyksiin.

:::caution
Kuten minkä tahansa tekoälyavustajan kohdalla, vastaukset voivat olla vääriä. Tarkista vastauksen perustana olevat tietueet sen sisältämien linkkien avulla.
:::

## Miten se toimii

Avustaja ei tunne sukupuuta etukäteen. Vastatakseen kysymykseen suuri kielimalli hakee tarvitsemansa tietueet pitkälti samalla tavalla kuin sinä itse:

- se hakee puusta [kokotekstihaun](../search/) avulla,
- se suodattaa henkilöitä, tapahtumia ja perheitä esimerkiksi nimien, päivämäärien, paikkojen tai lasten lukumäärän perusteella,
- se etsii henkilön esivanhemmat, jälkeläiset ja muut sukulaiset sekä heidän sukulaisuussuhteensa,
- se lukee henkilöiden, perheiden, tapahtumien, paikkojen ja muistiinpanojen täydelliset tietueet.

Sen jälkeen se vastaa löytämiensä tietueiden perusteella ja lisää vastaukseen linkit niihin. Työskentelyn aikana näet sen käyttämät työkalut, joten voit seurata etenemistä. Pidemmän aikaa vievät kysymykset suoritetaan taustalla – voit siirtyä muualle ja palata myöhemmin.

Avustaja vastaa sukuasi koskeviin kysymyksiin vain puusi perusteella, ei kielimallin yleisen tietämyksen perusteella – ei edes silloin, kun kyse on tunnetuista henkilöistä. Jos puuhun ei ole kirjattu jotain tietoa, se kertoo siitä ja mainitsee löytämänsä asiaan liittyvät tiedot, esimerkiksi muistiinpanossa. Se näkee vain tiedot, joita sinulla on oikeus nähdä: yksityisten tietueiden linkit näytetään pelkkänä tekstinä käyttäjille, jotka eivät voi tarkastella niitä.

Jatkokysymykset säilyttävät aiempien kysymysten kontekstin samassa keskustelussa, joten voit kysyä henkilöstä ensin ja sen jälkeen esimerkiksi: ”Ja milloin hän kuoli?”

## Mitä voit kysyä

- **Henkilöitä koskevat faktat**: ”Milloin Mary Smith syntyi?” tai ”Mitkä ovat John Doen lasten nimet?”
- **Sukulaiset**: ”Ketkä ovat Jane Smithin isovanhemmat?” tai ”Mitkä Johann Meyerin jälkeläisistä muuttivat Amerikkaan?”
- **Kriteereihin perustuvat haut**: ”Kuka syntyi Lontoossa vuoden 1850 jälkeen?”, ”Luettele vuosina 1920–1950 solmitut avioliitot” tai ”Millä pareilla oli vähintään viisi lasta?”
- **Paikat**: ”Mitkä tapahtumat tapahtuivat Pariisissa?” tai ”Kuka syntyi Tanskassa?” – mukaan lasketaan myös suuremman paikan sisällä olevat paikat.
- **Muistiinpanot**: ”Mitä muistiinpanoissa sanotaan Meyerin perheen maatilasta?”

Kysymykset, jotka edellyttävät koko puun tarkastelua kerralla, kuten ”Mikä on yleisin etunimi?”, toimivat huonommin, koska avustaja näkee kunkin haun yhteydessä vain rajallisen määrän tietueita.

## Gramps Webiä koskevat kysymykset

Voit myös kysyä, miten Gramps Webissä tehdään jotain, esimerkiksi ”Miten yhdistän kaksi henkilöä?” tai ”Miten voin tehdä henkilön yksityiseksi?” Tällaisissa kysymyksissä avustaja lukee tämän dokumentaation puusi sijaan ja linkittää sivulle, johon sen vastaus perustuu. Se kertoo myös, jos toiminto edellyttää roolia, jota sinulla ei ole, tai jos palvelimen ylläpitäjän on otettava toiminto käyttöön. Tämä toimii, ellei palvelimen ylläpitäjä ole poistanut toimintoa käytöstä.

## Kuvien kysyminen

Jos palvelimen ylläpitäjä on ottanut toiminnon käyttöön, kehotteessa on painike kuvien liittämistä varten. Voit myös liittää kuvan leikepöydältä tai pudottaa kuvatiedostoja kehotteen päälle. Kysymykseen voi liittää enintään neljä kuvaa, esimerkiksi kirkonkirjamerkinnän skannauksen ja kysyä: ”Kuka tässä merkinnässä mainitaan, ja löytyvätkö he puustani?”

Kuvat lähetetään vain sen kysymyksen mukana, johon ne on liitetty. Jatkokysymyksissä voit viitata siihen, mitä avustaja sanoi kuvista, mutta et itse kuviin, joten liitä ne tarvittaessa uudelleen. Jos puullasi on tekoälyn käytön rajoitus, jokainen kuva lasketaan ylimääräisen kysymyksen veroiseksi.

## Avustajan salliminen muuttaa puutasi

Jos palvelimen ylläpitäjä on ottanut toiminnon käyttöön, muokkaajat, omistajat ja ylläpitäjät voivat pyytää avustajaa muuttamaan puuta, esimerkiksi ”Lisää Johann Meyerille kaste 3. toukokuuta 1802 St. Mary'ssa” tai ”Korjaa Anna Smithin syntymävuosi, sen pitäisi olla 1871”.

Avustaja ei koskaan muuta mitään oma-aloitteisesti. Se vastaa **Ehdotetut muutokset** -kortilla, jossa luetellaan kaikki tietueet, jotka se lisäisi, joita se muokkaisi tai jotka se poistaisi. Vanhat arvot on yliviivattu ja uudet arvot korostettu. Mitään ei tapahdu, ennen kuin napsautat **Käytä**. Muutokset tehdään sen jälkeen yhtenä toimenpiteenä, jonka voit kumota kuten minkä tahansa muun muokkauksen joko näkyviin tulevasta viestistä tai [muutoshistoriasta](../revisions/).

Tarkista ehdotus huolellisesti ennen sen käyttämistä – varmista erityisesti, että avustaja valitsi oikean henkilön eikä lisännyt uutta tietuetta (kuten paikkaa tai lähdettä), joka on jo puussasi hieman eri nimellä. Jos ehdotus ei ole aivan oikein, kerro, mitä pitäisi muuttaa, niin avustaja tekee uuden ehdotuksen.

Kun ehdotus on otettu käyttöön, saman keskustelun vanhempia ehdotuksia ei voi enää ottaa käyttöön, koska ne tehtiin puun ollessa aiemmassa tilassa. Näin käy myös, jos jotakin ehdotuksen kohteena ollutta tietuetta on sillä välin muutettu.

## Vinkkejä kysymysten esittämiseen

- **Nimeä henkilöt.** Avustaja ei tiedä, kuka sinä olet tai kuka on kotihenkilösi, joten kysy ”Anna Smithin (syntynyt 1950) isoäidistä” sen sijaan, että kysyisit ”isoäidistäni”. Voit käyttää myös Gramps-tunnisteita, esimerkiksi ”I0042:n lapset”.
- **Ole täsmällinen**, kun nimet ovat yleisiä: ”Milloin Bostonissa vuonna 1850 syntynyt John Smith avioitui?” on parempi kuin ”Milloin John Smith avioitui?”
- **Käytä omaa kieltäsi.** Voit kysyä omalla kielelläsi ja saada vastaukset samalla kielellä.
- **Kysy uudelleen eri tavalla**, jos vastaus vaikuttaa puutteelliselta – esimerkiksi nimeämällä sinua kiinnostavan paikan tai ajanjakson.

:::tip
Kerro yhteisölle kokemuksistasi asioista, jotka toimivat ja jotka eivät toimi.
:::
