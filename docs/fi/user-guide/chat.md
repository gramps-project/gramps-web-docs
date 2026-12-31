---
title: AI-avustajan käyttäminen
description: Näin esität Gramps Webin AI-avustajalle kysymyksiä sukupuustasi tai Gramps Webistä ja annat sen ehdottaa muutoksia.
---

Gramps Webin **Avustaja**-näkymä (jos se on otettu käyttöön asennuksessasi) tarjoaa pääsyn AI-avustajaan, joka vastaa sukupuusi käyttöä koskeviin kysymyksiin – sekä Gramps Webin käyttöä koskeviin kysymyksiin.

:::caution
Kuten minkä tahansa AI-avustajan tapauksessa, vastaukset voivat olla vääriä. Tarkista vastauksen linkkien avulla tietueet, joihin vastaus perustuu.
:::

## Miten se toimii

Avustaja ei tunne sukupuuta etukäteen. Vastatakseen kysymykseen suuri kielimalli etsii tarvitsemansa tietueet paljolti samalla tavalla kuin sinä itse:

- se hakee sukupuusta [koko tekstin haulla](../search/),
- se suodattaa henkilöitä, tapahtumia ja perheitä esimerkiksi nimien, päivämäärien, paikkojen tai lasten lukumäärän perusteella,
- se etsii henkilön esivanhemmat, jälkeläiset ja muut sukulaiset sekä heidän sukulaisuussuhteensa,
- se lukee henkilöiden, perheiden, tapahtumien, paikkojen ja muistiinpanojen täydelliset tietueet.

Sen jälkeen se vastaa löytämiensä tietueiden perusteella ja lisää niihin linkit. Työskentelyn aikana näet sen käyttämät työkalut, joten voit seurata toimintaa. Pidemmän aikaa vievät kysymykset suoritetaan taustalla – voit siirtyä muualle ja palata myöhemmin.

Avustaja vastaa sukuasi koskeviin kysymyksiin vain sukupuusi perusteella, ei kielimallin yleisen tietämyksen perusteella – tämä koskee myös tunnettuja henkilöitä. Jos sukupuuhun ei ole tallennettu jotakin tietoa, avustaja kertoo sen ja mainitsee löytämänsä asiaan liittyvät tiedot, esimerkiksi muistiinpanossa. Se näkee vain tiedot, joita sinulla on oikeus nähdä: yksityisiin tietueisiin johtavat linkit näytetään pelkkänä tekstinä käyttäjille, jotka eivät voi tarkastella niitä.

Jatkokysymykset säilyttävät aiempien kysymysten asiayhteyden samassa keskustelussa, joten voit kysyä henkilöstä ensin ja sen jälkeen esimerkiksi: ”Ja milloin hän kuoli?”

## Mitä voit kysyä

- **Henkilöitä koskevat tiedot**: ”Milloin Mary Smith syntyi?” tai ”Mitkä ovat John Doen lasten nimet?”
- **Sukulaiset**: ”Ketkä ovat Jane Smithin isovanhemmat?” tai ”Mitkä Johann Meyerin jälkeläiset muuttivat Amerikkaan?”
- **Kriteereihin perustuvat haut**: ”Kuka syntyi Lontoossa vuoden 1850 jälkeen?”, ”Luettele vuosina 1920–1950 solmitut avioliitot” tai ”Millä pareilla oli vähintään viisi lasta?”
- **Paikat**: ”Mitkä tapahtumat tapahtuivat Pariisissa?” tai ”Kuka syntyi Tanskassa?” – suuremman paikan sisällä olevat paikat otetaan mukaan.
- **Muistiinpanot**: ”Mitä Meyerin perheen maatilasta kertovissa muistiinpanoissa sanotaan?”

Koko sukupuuta kerralla edellyttävät kysymykset, kuten ”Mikä on yleisin etunimi?”, toimivat heikommin, koska avustaja näkee kullakin haulla vain rajallisen määrän tietueita.

## Gramps Webiä koskevat kysymykset

Voit myös kysyä, miten jokin tehdään Gramps Webissä, esimerkiksi ”Miten yhdistän kaksi henkilöä?” tai ”Miten voin tehdä henkilöstä yksityisen?” Tällaisissa kysymyksissä avustaja lukee tämän dokumentaation sukupuusi sijaan ja lisää linkin sivulle, johon sen vastaus perustuu. Se kertoo myös, jos toiminto edellyttää roolia, jota sinulla ei ole, tai jos palvelimen ylläpitäjän on otettava toiminto käyttöön. Tämä toimii, ellei palvelimen ylläpitäjä ole poistanut toimintoa käytöstä.

## Kuvia koskevien kysymysten esittäminen

Jos palvelimen ylläpitäjä on ottanut toiminnon käyttöön, kehotteessa on painike kuvien liittämistä varten. Voit myös liittää kuvan leikepöydältä tai pudottaa kuvatiedostoja kehotteeseen. Kysymykseen voi liittää enintään neljä kuvaa, esimerkiksi kirkonkirjamerkinnän skannauksen ja kysyä: ”Kuka tässä merkinnässä mainitaan, ja ovatko he sukupuussani?”

Kuvat lähetetään vain sen kysymyksen mukana, johon ne on liitetty. Jatkokysymyksissä voi viitata siihen, mitä avustaja sanoi kuvista, mutta ei itse kuviin, joten liitä kuvat uudelleen tarvittaessa. Jos sukupuullasi on AI-käytön rajoitus, jokainen kuva lasketaan yhdeksi ylimääräiseksi kysymykseksi.

## Avustajan salliminen muuttaa sukupuuta

Jos palvelimen ylläpitäjä on ottanut toiminnon käyttöön, muokkaajat, omistajat ja ylläpitäjät voivat pyytää avustajaa muuttamaan sukupuuta, esimerkiksi ”Lisää Johann Meyerille 3. toukokuuta 1802 St. Mary'sissä tapahtunut kaste” tai ”Korjaa Anna Smithin syntymävuosi, sen pitäisi olla 1871”.

Avustaja ei koskaan muuta mitään itsenäisesti. Se vastaa **Ehdotetut muutokset** -kortilla, jossa luetellaan kaikki tietueet, jotka se lisäisi, muokkaisi tai poistaisi. Vanhat arvot on yliviivattu ja uudet arvot korostettu. Mitään ei tapahdu, ennen kuin napsautat **Käytä**. Muutokset tehdään sitten yhtenä toimenpiteenä, jonka voit kumota kuten minkä tahansa muun muokkauksen joko näkyviin tulevasta viestistä tai [muutoshistoriasta](../revisions/).

Tarkista ehdotus huolellisesti ennen sen käyttämistä – varmista erityisesti, että avustaja valitsi oikean henkilön eikä lisännyt uutta tietuetta (kuten paikkaa tai lähdettä), joka on jo sukupuussasi hieman eri nimellä. Jos ehdotus ei ole aivan oikein, kerro mitä pitää muuttaa, niin avustaja tekee uuden ehdotuksen.

Kun ehdotus on otettu käyttöön, saman keskustelun vanhempia ehdotuksia ei voi enää ottaa käyttöön, koska ne tehtiin puun aiemman tilanteen perusteella. Näin käy myös, jos jotakin muutoksen kohteena olevaa tietuetta on muutettu sillä välin.

## Vinkkejä kysymysten esittämiseen

- **Nimeä henkilöt.** Voit kysyä ”isoäidistäni”, jos puun omistaja on [yhdistänyt tilisi henkilöön](../../administration/users/#edit-a-user) puussa (Gramps Web API 3.27 tai uudempi). Muussa tapauksessa avustaja ei tiedä, kuka olet, vaikka olisit valinnut kotihenkilön, joten kysy esimerkiksi ”Anna Smithin (syntynyt 1950) isoäidistä”. Voit käyttää myös Gramps-tunnisteita, kuten ”I0042:n lapset”.
- **Ole täsmällinen**, kun nimet ovat yleisiä: ”Milloin Bostonissa vuonna 1850 syntynyt John Smith meni naimisiin?” on parempi kuin ”Milloin John Smith meni naimisiin?”
- **Käytä omaa kieltäsi.** Voit kysyä omalla kielelläsi ja saada vastaukset samalla kielellä.
- **Kysy uudelleen eri tavalla**, jos vastaus vaikuttaa puutteelliselta – nimeä esimerkiksi paikka tai ajanjakso, josta olet kiinnostunut.

:::tip
Kerro yhteisölle kokemuksistasi asioista, jotka toimivat ja jotka eivät toimi.
:::
