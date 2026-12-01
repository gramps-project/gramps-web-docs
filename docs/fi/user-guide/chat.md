---
title: Tekoälyavustajan käyttäminen
description: Kuinka esittää Gramps Webin tekoälyavustajalle kysymyksiä sukupuustasi ja antaa sen ehdottaa muutoksia.
---

Gramps Webin **Avustaja**-näkymä (jos se on otettu käyttöön asennuksessasi) tarjoaa pääsyn tekoälyavustajaan, joka vastaa sukupuuta koskeviin kysymyksiin.

:::caution
Kuten minkä tahansa tekoälyavustajan tapauksessa, vastaukset voivat olla virheellisiä. Tarkista vastauksen linkkien avulla, mihin tietueisiin se perustuu.
:::

## Näin se toimii

Avustaja ei tunne sukupuuta etukäteen. Vastatakseen kysymykseen suuri kielimalli hakee tarvitsemansa tietueet pitkälti samalla tavalla kuin sinä itse:

- se hakee puusta [koko tekstin haulla](../search/),
- se suodattaa henkilöitä, tapahtumia ja perheitä esimerkiksi nimien, päivämäärien, paikkojen tai lasten lukumäärän perusteella,
- se etsii henkilön esivanhemmat, jälkeläiset ja muut sukulaiset sekä heidän sukulaisuussuhteensa,
- se lukee henkilöiden, perheiden, tapahtumien, paikkojen ja muistiinpanojen täydelliset tietueet.

Sen jälkeen se vastaa löytämiensä tietueiden perusteella ja lisää vastaukseen linkit niihin. Työskentelyn aikana näet käytettävät työkalut, joten voit seurata etenemistä. Pidemmän ajan vievät kysymykset käsitellään taustalla – voit siirtyä muualle ja palata myöhemmin.

Avustaja vastaa ainoastaan sukupuusi tietojen perusteella, ei kielimallin yleisen tietämyksen pohjalta – tämä koskee myös tunnettuja henkilöitä. Jos puuhun ei ole tallennettu jotakin tietoa, avustaja kertoo sen ja mainitsee löytämänsä asiaan liittyvät tiedot, esimerkiksi muistiinpanossa. Se näkee vain tiedot, joiden katseluun sinulla on oikeus: yksityisiin tietueisiin johtavat linkit näytetään käyttäjille, jotka eivät voi tarkastella niitä, pelkkänä tekstinä.

Jatkokysymykset säilyttävät aiempien kysymysten asiayhteyden samassa keskustelussa, joten voit kysyä henkilöstä ensin ja sen jälkeen esimerkiksi: ”Ja milloin hän kuoli?”

## Mitä voit kysyä

- **Henkilöitä koskevat faktat**: ”Milloin Mary Smith syntyi?” tai ”Mitkä ovat John Doen lasten nimet?”
- **Sukulaiset**: ”Ketkä ovat Jane Smithin isovanhemmat?” tai ”Mitkä Johann Meyerin jälkeläisistä muuttivat Amerikkaan?”
- **Kriteereihin perustuvat haut**: ”Kuka syntyi Lontoossa vuoden 1850 jälkeen?”, ”Luettele avioliitot vuosilta 1920–1950” tai ”Millä pareilla oli vähintään viisi lasta?”
- **Paikat**: ”Mitkä tapahtumat tapahtuivat Pariisissa?” tai ”Kuka syntyi Tanskassa?” – suuremman paikan sisällä olevat paikat otetaan mukaan.
- **Muistiinpanot**: ”Mitä muistiinpanoissa sanotaan Meyerin perheen maatilasta?”

Kysymykset, jotka edellyttävät koko puun tarkastelua kerralla, kuten ”Mikä on yleisin etunimi?”, toimivat heikommin, koska avustaja näkee kullakin haulla vain rajallisen määrän tietueita.

## Kuvista kysyminen

Jos palvelimen ylläpitäjä on ottanut ominaisuuden käyttöön, kehotteessa on painike kuvien liittämistä varten. Voit myös liittää kuvan leikepöydältä tai pudottaa kuvatiedostoja kehotteen päälle. Kysymykseen voi liittää enintään neljä kuvaa, esimerkiksi kirkonkirjamerkinnän skannauksen ja kysyä: ”Kuka tässä merkinnässä mainitaan, ja ovatko he sukupuussani?”

Kuvat lähetetään vain sen kysymyksen mukana, johon ne on liitetty. Jatkokysymyksissä voit viitata siihen, mitä avustaja sanoi kuvista, mutta et itse kuviin, joten liitä ne tarvittaessa uudelleen. Jos puullasi on tekoälyn käytön rajoitus, jokainen kuva lasketaan ylimääräisen kysymyksen tavoin.

## Avustajan salliminen muuttaa puuta

Jos palvelimen ylläpitäjä on ottanut ominaisuuden käyttöön, muokkaajat, omistajat ja ylläpitäjät voivat pyytää avustajaa muuttamaan puuta, esimerkiksi ”Lisää Johann Meyerille kaste 3. toukokuuta 1802 St. Mary's -kirkossa” tai ”Korjaa Anna Smithin syntymävuosi, sen pitäisi olla 1871”.

Avustaja ei koskaan muuta mitään itsenäisesti. Se vastaa **Ehdotetut muutokset** -kortilla, jossa luetellaan jokainen tietue, jonka se lisäisi, muokkaisi tai poistaisi; vanhat arvot on yliviivattu ja uudet arvot korostettu. Mitään ei tapahdu, ennen kuin napsautat **Ota käyttöön**. Muutokset tehdään sitten yhtenä toimenpiteenä, jonka voit kumota kuten minkä tahansa muun muokkauksen joko näkyviin tulevasta viestistä tai [muutoshistoriassa](../revisions/).

Tarkista ehdotus huolellisesti ennen sen käyttöönottoa – varmista erityisesti, että avustaja valitsi oikean henkilön eikä lisännyt uutta tietuetta (kuten paikkaa tai lähdettä), joka on jo puussasi hieman eri nimellä. Jos ehdotus ei ole aivan oikein, kerro, mitä pitää muuttaa, niin avustaja tekee uuden ehdotuksen.

Kun ehdotus on otettu käyttöön, saman keskustelun vanhempia ehdotuksia ei voi enää ottaa käyttöön, koska ne tehtiin puun aiemman tilan perusteella. Näin käy myös, jos jotakin ehdotuksen kohteena ollutta tietuetta on sillä välin muutettu.

## Vinkkejä kysymysten esittämiseen

- **Nimeä henkilöt.** Avustaja ei tiedä, kuka sinä olet tai kuka on kotihenkilösi, joten kysy ”isoäitini” sijaan esimerkiksi ”Anna Smithin (syntynyt 1950) isoäidistä”. Voit käyttää myös Gramps-tunnuksia, esimerkiksi ”I0042:n lapset”.
- **Ole täsmällinen**, kun nimet ovat yleisiä: ”Milloin Bostonissa vuonna 1850 syntynyt John Smith meni naimisiin?” on parempi kuin ”Milloin John Smith meni naimisiin?”
- **Käytä omaa kieltäsi.** Voit kysyä omalla kielelläsi ja saada vastaukset samalla kielellä.
- **Kysy uudelleen eri tavalla**, jos vastaus vaikuttaa puutteelliselta – esimerkiksi nimeämällä paikan tai ajanjakson, josta olet kiinnostunut.

:::tip
Kerro yhteisölle kokemuksistasi asioista, jotka toimivat ja jotka eivät toimi.
:::
