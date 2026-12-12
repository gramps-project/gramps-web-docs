---
title: Kartta
description: Miten voit tutkia sukupuusi paikkoja Gramps Webin kartalla historiallisten karttojen, mukautettujen peittokuvien ja aikajanan avulla.
---

Kartta-sivulla kaikki sukupuusi paikat näytetään interaktiivisina merkkeinä maantieteellisellä kartalla. Sivulle pääsee sivupalkista.

## Paikkamerkit

Kartalla näytetään vain paikat, joiden GPS-koordinaatit on tallennettu Gramps-tietokantaan. Koordinaatittomat paikat jätetään hiljaisesti pois. GPS-koordinaatit voi asettaa paikan tietosivulla (muokkaa paikkaa ja täytä leveys- ja pituusastekentät).

:::tip
Jos moni paikka puuttuu kartalta, avaa paikan tietosivu ja tarkista, onko leveys- ja pituusasteet asetettu. Voit lisätä tai korjata koordinaatit suoraan paikan muokkausnäkymässä.
:::

Jokainen koordinaatit sisältävä paikka näytetään merkkinä. Merkin napsauttaminen avaa yhteenvetokortin, jossa näkyvät paikan nimi sekä siihen linkitetyt tapahtumat ja henkilöt. Avaa paikan koko tietosivu napsauttamalla kortissa olevaa paikan nimeä.

## Haku

Kartan vasemmassa yläkulmassa oleva hakukenttä hakee kirjoittaessasi ja ryhmittelee tulokset kolmen otsikon alle:

- **Paikat** – sukupuusi paikat. Kun valitset paikan, kartta siirtyy sen kohdalle ja korostaa sen merkin.
- **Henkilöt** – sukupuusi henkilöt. Kun valitset henkilön, kartta siirtyy henkilönäkymään, joka kuvataan [alla](#henkilon-seuraaminen-kartalla).
- **Ulkoinen** – sijainnit [OpenStreetMapista](https://www.openstreetmap.org/) kaikkialta maailmasta. Kun valitset sijainnin, kartta siirtyy kyseiseen sijaintiin ja lähentää sitä; tämä ei suodata sukupuusi paikkoja eikä muuta niitä.

Ulkoiset tulokset ovat hyödyllisiä myös lisätessäsi koordinaatteja paikalle: voit etsiä sijainnin täältä ja tarkistaa sen ennen leveys- ja pituusasteiden syöttämistä.

## Henkilön seuraaminen kartalla

Kun valitset henkilön kartan hakukentästä tai henkilön tietosivulla olevalla **Avaa kartalla** -painikkeella, hänen tapahtumiinsa liittyvät paikat näytetään viivoilla yhdistettyinä aikajärjestyksessä. Näihin sisältyvät myös hänen perheidensä tapahtumat, kuten avioliitot. Jokaisen viivan varrella olevat pienet nuolet ilmaisevat matkustussuunnan, joten voit seurata henkilön elämää syntymästä kuolemaan kartalla.

Henkilön kortissa oleva **Esivanhemmat** lisää kaikkien hänen esivanhempiensa tapahtumat.

Myös paikan tietosivulla on **Avaa kartalla** -painike, joka avaa kartan kyseiseen paikkaan keskitettynä.

## Aikajana

Sivun alareunassa oleva aikajana suodattaa näytettävät paikkamerkit niihin liittyvien tapahtumien vuoden perusteella:

- Valitse vuosi vetämällä kahvaa.
- Näytetään vain paikat, jotka on yhdistetty valitulle ajanjaksolle osuviin tapahtumiin.
- Tämän avulla voit jäljittää, missä esivanhempasi asuivat tiettynä historian ajankohtana.

## Karttatasot

Karttatasojen valitsinpainikkeella (pinottujen tasojen kuvake vasemmassa alakulmassa) voit valita kahdesta pohjakartasta. Niiden alapuolella luetellaan omat karttatasosi kohdassa ”Omat kartat” (katso [Mukautetut karttapeittokuvat](#mukautetut-karttapeittokuvat) ja [Paikkojen karttatiedostot](#paikkojen-karttatiedostot)) sekä [Wikidatan rakennukset](#wikidatan-rakennukset) -taso kohdassa ”Ulkoinen”. Jokaisen tason voi ottaa käyttöön tai poistaa käytöstä.

Molempien pohjakarttojen nimet näytetään Gramps Webissä valitsemallasi kielellä, jos karttadatalla on kyseisellä kielellä nimi, ja muutoin paikallisella nimellä.

### Pohjakartta

Oletustaso, jonka tarjoaa [OpenFreeMap](https://openfreemap.org) (Liberty-tyyli vaaleassa tilassa ja tumma tyyli tummassa tilassa). Tämä on nykyaikainen yleiskäyttöinen kartta, joka soveltuu paikkojen paikantamiseen.

### Historiallinen kartta

Vaihtaa pohjakartaksi [OpenHistoricalMapin](https://www.openhistoricalmap.org) (OHM), yhteisölähtöisen projektin, joka kartoittaa maailmaa sellaisena kuin se oli eri ajankohtina. Voit ajatella sitä OpenStreetMapin historiallisena vastineena.

Kun Historiallinen kartta -taso on aktiivinen, aikajana suodattaa myös karttatiilet: OHM näyttää kartan sellaisena kuin se oli valittuna vuonna, joten nykyaikaisten sijaan näytetään historialliset rajat, paikannimet ja kohteet. Näin voit nähdä samassa näkymässä sekä esivanhempasi sijainnin että sen aikaisen maantieteellisen ja poliittisen ympäristön.

:::note
OpenHistoricalMapin kattavuus vaihtelee alueen ja ajanjakson mukaan. Alueilla tai aikakausina, joilla on vähän sisältöä, historialliset tiedot voivat olla rajallisia. Jos huomaat puuttuvia tai virheellisiä historiallisia tietoja, harkitse [OpenHistoricalMapiin osallistumista](https://www.openhistoricalmap.org) – se on avoin yhteisöprojekti, jota kuka tahansa voi muokata.
:::

## Mukautetut karttapeittokuvat

Sisäänrakennettujen pohjatasojen lisäksi voit muuttaa minkä tahansa skannatun historiallisen karttakuvan – joka on tallennettu Grampsiin **Media**-objektina – mukautetuksi peittokuvaksi, joka sijoitetaan reaaliaikaisen kartan päälle. Tämä on hyödyllistä, kun haluat verrata vanhojen asemakaavojen, pitäjänkarttojen tai kiinteistökarttojen skannauksia suoraan nykyaikaiseen tai historialliseen maantieteeseen.

### Kuvan georeferointi

1. Avaa skannatun karttakuvan mediaobjekti ja siirry muokkaustilaan.
2. Avaa ”Kartta”-välilehti ja napsauta **Muokkaa koordinaatteja**. Tämä avaa georeferointi-ikkunan, jossa kuva ja kartta näkyvät rinnakkain.
3. Napsauta **Valitse piste kartalta** ja napsauta sitten kartalta sijaintia, jota kuvan pisteen pitäisi vastata. Kuva sijoitetaan kartalle ensimmäisen kerran heti, kun piste on valittu.
4. Muuta kuvan kokoa **Mittakaava**-liukusäätimellä ja näe pohjakartta sen läpi sijoittelun aikana **Peittävyys**-liukusäätimellä.
5. Napsauta **Kohdista kuva** ja napsauta karttaa uudelleen siirtääksesi kuvaa niin, että kiinnitetty piste osuu täsmälleen kohdalleen.
6. Toista mittakaavan, peittävyyden ja kohdistamisen vaiheet, kunnes kuva vastaa alla olevaa maantiedettä, ja tallenna.

Taustalla tämä tallentaa kuvan kulmien koordinaatit mediaobjektin `map:bounds`-attribuuttiin.

### Peittokuvien tarkasteleminen Kartta-sivulla

Kun mediaobjekti on georeferoitu tällä tavalla, se tulee automaattisesti käytettäväksi vaihdettavana tasona Kartta-sivulla. Avaa karttatasojen valitsin (pinottujen tasojen kuvake vasemmassa alakulmassa), niin voit näyttää tai piilottaa jokaisen peittokuvan erikseen pohjakartasta riippumatta. Peittokuvat luetellaan mediaobjektin otsikon mukaan.

Jokaisen peittokuvan nimen alla on peittävyysliukusäädin, jonka avulla näet pohjakartan sen läpi.

## Paikkojen karttatiedostot

Paikkoihin voi liittää karttatiedostoja mediaobjekteina – esimerkiksi pitäjän, alueen tai tilan rajoja tai reitin. Tuettuja ovat KML- (`.kml`), GeoJSON- (`.geojson`) ja GPX- (`.gpx`) tiedostot.

Kun valitset paikan kartalta, sen karttatiedostot piirretään kartan päälle käyttäen tiedostoon tallennettuja värejä, jos niitä on. Tämä toimii myös koordinaatittomilla paikoilla: tällöin kartta lähentää tiedostojen kattamalle alueelle. Kun paikka on valittuna, sen tiedostot luetellaan karttatasojen valitsimessa kohdassa ”Omat kartat”, jossa voit poistaa yksittäiset tiedostot käytöstä.

Voit lisätä karttatiedoston paikalle lisäämällä sen paikan galleriaan kuten minkä tahansa muun [mediatiedoston](../media/).

## Wikidatan rakennukset

”Wikidatan rakennukset” -taso näyttää [Wikidataan](https://www.wikidata.org/) tallennettuja rakennuksia, kuten kirkkoja, maatiloja tai kaupunkitaloja. Taso on oletuksena poissa käytöstä, ja voit ottaa sen käyttöön karttatasojen valitsimessa kohdassa ”Ulkoinen”. Rakennukset näytetään vain, kun karttaa on lähennetty riittävästi. Kun aikajana on aktiivinen, näytetään vain valittuna ajankohtana olemassa olleet rakennukset.

Napsauttamalla rakennusta näet sen Wikidata-tiedot, kuten rakennus- tai purkamisajankohdan, osoitteet, asukkaat ja omistajat.

### Rakennuksen tallentaminen paikkana

Objekteja lisäävät käyttäjät näkevät rakennuksen tiedoissa **Tallenna paikaksi** -painikkeen. Se avaa uuden paikan lomakkeen, johon on valmiiksi täytetty rakennuksen nimi kielelläsi, paikan tyyppi (`Farm` maatiloille ja muutoin `Building`), koordinaatit sekä linkki Wikidata-kohteeseen. Täydennä lomake esimerkiksi valitsemalla ympäröivä paikka ja tallenna se.

Jos puusi paikka sijaitsee samassa paikassa kuin rakennus, painikkeessa lukee sen sijaan **Avaa tallennettu paikka**, ja se näyttää kyseisen paikan.

:::note
Palvelimen ylläpitäjä voi poistaa Wikidatan rakennukset -tason käytöstä [käyttöliittymän määrityksen](../../install_setup/frontend-config/) `mapWikidata`-asetuksella.
:::
