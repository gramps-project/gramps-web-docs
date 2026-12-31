---
title: Kartta
description: Kuinka tutkit sukupuusi paikkoja Gramps Webin kartalla historiallisten karttojen, mukautettujen peittokuvien ja aikajanan avulla.
---

Kartta-sivu näyttää kaikki sukupuusi paikat interaktiivisina merkkeinä maantieteellisellä kartalla. Sivulle pääsee sivupalkista.

## Paikkamerkit

Kartalla näytetään vain paikat, joiden GPS-koordinaatit on tallennettu Gramps-tietokantaan. Koordinaatittomat paikat jätetään hiljaisesti pois. GPS-koordinaatit voidaan asettaa paikan tietosivulla (muokkaa paikkaa ja täytä leveys- ja pituusastekentät).

:::tip
Jos monet paikoistasi puuttuvat kartalta, avaa paikan tietosivu ja tarkista, onko leveys- ja pituusaste asetettu. Voit lisätä tai korjata koordinaatit suoraan paikan muokkausnäkymässä.
:::

Jokainen koordinaatit sisältävä paikka näytetään merkkinä. Mitä enemmän tapahtumia paikalla on, sitä suurempi sen merkki on; vain suodattimia ja aikajanaa vastaavat tapahtumat lasketaan mukaan. Kun napsautat merkkiä, avautuu yhteenvetokortti, jossa näkyvät paikan nimi sekä siihen liittyvät tapahtumat ja henkilöt. Avaa koko paikan tietosivu napsauttamalla kortissa paikan nimeä.

## Haku

Kartan vasemman yläkulman hakukenttä hakee kirjoittaessasi ja ryhmittelee tulokset kolmen otsikon alle:

- **Paikat** – sukupuusi paikat. Kun valitset yhden, kartta keskitetään siihen ja sen merkki korostetaan.
- **Henkilöt** – sukupuusi henkilöt. Kun valitset yhden, kartta siirtyy alla kuvattuun henkilönäkymään [Henkilön seuraaminen kartalla](#henkilön-seuraaminen-kartalla).
- **Ulkoiset** – sijainnit [OpenStreetMapista](https://www.openstreetmap.org/) kaikkialta maailmasta. Kun valitset yhden, kartta vain keskitetään ja zoomataan kyseiseen sijaintiin; se ei suodata sukupuusi paikkoja eikä muuta niitä.

Ulkoiset tulokset ovat hyödyllisiä myös silloin, kun lisäät paikan koordinaatteja: voit etsiä sijainnin täältä nähdäksesi, missä se on, ennen kuin syötät sen leveys- ja pituusasteen.

## Henkilön seuraaminen kartalla

Kun valitset henkilön kartan hakukentästä tai henkilön tietosivulla olevalla **Avaa kartalla** -painikkeella, kartalla näytetään kyseisen henkilön tapahtumiin liittyvät paikat – mukaan lukien hänen perheidensä tapahtumat, kuten avioliitot – jotka yhdistetään viivoilla aikajärjestyksessä. Kunkin viivan varrella olevat pienet nuolet osoittavat kulkusuunnan, joten voit seurata henkilön elämää syntymästä kuolemaan kartalla.

Henkilön kortissa oleva **Esivanhemmat** lisää kaikkien hänen esivanhempiensa tapahtumat.

Myös paikan tietosivulla on **Avaa kartalla** -painike, joka avaa kartan keskitettynä kyseiseen paikkaan.

## Aikajana

Sivun alareunassa oleva aikajana suodattaa näytettävät paikkamerkit niihin liittyvien tapahtumien vuoden perusteella:

- Valitse vuosi vetämällä kahvaa.
- Vain paikat, jotka liittyvät valittuun aikaväliin sijoittuviin tapahtumiin, näytetään.
- Käytä tätä selvittääksesi, missä esivanhempasi asuivat tiettynä ajankohtana historiassa.

## Karttatasot

Tasojen vaihtopainikkeella (pinottujen tasojen kuvake vasemmassa alakulmassa) voit valita kahdesta pohjakartasta. Niiden alla näkyvät omat karttatasosi kohdassa ”Omat kartat” (katso [Mukautetut karttapeittokuvat](#mukautetut-karttapeittokuvat) ja [Paikkojen karttatiedostot](#paikkojen-karttatiedostot)) sekä [Wikidatan rakennukset](#wikidatan-rakennukset) -taso kohdassa ”Ulkoiset”. Voit ottaa kunkin niistä käyttöön tai poistaa sen käytöstä.

Molempien pohjakarttojen nimet näytetään Gramps Webissä valitsemallasi kielellä silloin, kun karttatiedoilla on kyseisellä kielellä nimi, ja muussa tapauksessa paikallisella nimellä.

### Pohjakartta

Oletustaso, jonka tarjoaa [OpenFreeMap](https://openfreemap.org) (Liberty-tyyli vaaleassa tilassa, tumma tyyli tummassa tilassa). Tämä on nykyaikainen yleiskäyttöinen kartta paikkojen paikantamiseen.

### Historiallinen kartta

Vaihtaa pohjakartaksi [OpenHistoricalMapin](https://www.openhistoricalmap.org) (OHM), yhteisölähtöisen projektin, joka kartoittaa maailmaa sellaisena kuin se oli eri ajankohtina – sitä voi ajatella OpenStreetMapin historiallisena vastineena.

Kun Historiallinen kartta -taso on aktiivinen, aikajana suodattaa myös itse karttatiilet: OHM näyttää kartan sellaisena kuin se oli valittuna vuonna, joten historialliset rajat, paikannimet ja kohteet näkyvät nykyaikaisten sijaan. Näin voit nähdä esi-isäsi sijainnin sekä kyseisen ajan maantieteellisen ja poliittisen kontekstin yhdessä näkymässä.

:::note
OpenHistoricalMapin kattavuus vaihtelee alueen ja ajanjakson mukaan. Alueilla tai aikakausina, joilla on vähän osallistujien lisäämää sisältöä, historialliset tiedot voivat olla rajallisia. Jos huomaat puuttuvia tai virheellisiä historiallisia tietoja, harkitse [osallistumista OpenHistoricalMapiin](https://www.openhistoricalmap.org) – kyseessä on avoin yhteisöprojekti, jota kuka tahansa voi muokata.
:::

### Lämpökartta

Kohdan **Paikat** alla tasojen vaihtaja voi näyttää merkkien sijaan lämpökartan. Kukin paikka lasketaan sen suodattimia ja aikajanaa vastaavien tapahtumien määrän, ei henkilöiden määrän, perusteella. Kun zoomaat yksittäisten kaupunkien tasolle, lämpökartta vaihtuu merkeiksi.

## Mukautetut karttapeittokuvat

Sisäänrakennettujen pohjatasojen lisäksi voit muuttaa minkä tahansa skannatun historiallisen karttakuvan – joka on tallennettu Grampsiin **Media**-objektina – mukautetuksi peittokuvaksi, joka sijoitetaan aktiivisen kartan päälle. Tämä on hyödyllistä, kun haluat verrata vanhojen asemakaavojen, pitäjänkarttojen tai tiluskarttojen skannauksia suoraan nykyaikaiseen tai historialliseen maantieteeseen.

### Kuvan georeferointi

1. Avaa skannatun karttakuvan mediaobjekti ja siirry muokkaustilaan.
2. Avaa ”Kartta”-välilehti ja napsauta **Muokkaa koordinaatteja**. Tämä avaa georeferointivalintaikkunan, jossa kuva näkyy kartan vieressä.
3. Napsauta **Valitse piste kartalta** ja napsauta sitten kartalla sijaintia, jota kuvan pisteen tulee vastata. Kuva sijoitetaan kartalle ensimmäisen kerran heti, kun piste on valittu.
4. Muuta kuvan kokoa **Mittakaava**-liukusäätimellä ja näe pohjakartta kuvan läpi sijoittelun aikana **Peittävyys**-liukusäätimellä.
5. Napsauta **Kohdista kuva** ja napsauta karttaa uudelleen siirtääksesi kuvaa niin, että merkitty piste kohdistuu täsmällisesti.
6. Toista mittakaavan, peittävyyden ja kohdistamisen vaiheet, kunnes kuva vastaa alla olevaa maantiedettä, ja tallenna.

Taustalla kuvan kulmien koordinaatit tallennetaan mediaobjektin `map:bounds`-attribuuttiin.

### Peittokuvien tarkasteleminen Kartta-sivulla

Kun mediaobjekti on georeferoitu tällä tavalla, se tulee automaattisesti käytettäväksi Kartta-sivun käyttöön otettavana tai käytöstä poistettavana tasona. Avaa tasojen vaihtaja (pinottujen tasojen kuvake vasemmassa alakulmassa) näyttääksesi tai piilottaaksesi kunkin peittokuvan pohjakartasta riippumatta. Peittokuvat luetellaan mediaobjektin otsikon perusteella.

Kunkin peittokuvan nimen alla on peittävyysliukusäädin, jonka avulla voit nähdä pohjakartan sen läpi.

## Paikkojen karttatiedostot

Paikkoihin voi liittää karttatiedostoja mediaobjekteina – esimerkiksi pitäjän, alueen tai tilan rajoja tai reitin. Tuettuja ovat KML- (`.kml`), GeoJSON- (`.geojson`) ja GPX-tiedostot (`.gpx`).

Kun valitset paikan kartalta, sen karttatiedostot piirretään kartan päälle käyttäen tiedostoon tallennettuja värejä, jos niitä on. Tämä toimii myös koordinaatittomilla paikoilla: silloin kartta zoomataan tiedostojen kattamalle alueelle. Kun paikka on valittuna, sen tiedostot näkyvät tasojen vaihtajassa kohdassa ”Omat kartat”, jossa voit poistaa kunkin niistä käytöstä.

Voit lisätä karttatiedoston paikkaan lisäämällä sen paikan galleriaan kuten minkä tahansa muun [mediatiedoston](../media/).

## Wikidatan rakennukset

”Wikidatan rakennukset” -taso näyttää [Wikidataan](https://www.wikidata.org/) tallennettuja rakennuksia, kuten kirkkoja, maatiloja tai kaupunkitaloja. Se on oletusarvoisesti poissa käytöstä, ja voit ottaa sen käyttöön tasojen vaihtajassa kohdassa ”Ulkoiset”. Rakennukset näytetään vain, kun karttaa on zoomattu riittävästi. Kun aikajana on aktiivinen, näytetään vain valittuna ajankohtana olemassa olleet rakennukset.

Napsauta rakennusta nähdäksesi sen tiedot Wikidatasta, kuten rakennus- tai purkamisajankohdan, osoitteet, asukkaat ja omistajat.

### Rakennuksen tallentaminen paikaksi

Kohteita lisäävät käyttäjät näkevät rakennuksen tiedoissa **Tallenna paikaksi** -painikkeen. Se avaa uuden paikan lomakkeen, joka on esitäytetty rakennuksenkielisellä nimellä, paikkatyypillä (`Farm` maatiloille, muulloin `Building`), koordinaateilla ja linkillä Wikidata-kohteeseen. Täydennä lomake esimerkiksi valitsemalla ympäröivä paikka ja tallenna se.

Jos puussasi oleva paikka sijaitsee samassa kohdassa kuin rakennus, painikkeessa lukee sen sijaan **Avaa tallennettu paikka**, ja se näyttää kyseisen paikan.

:::note
Palvelimen ylläpitäjä voi poistaa Wikidatan rakennukset -tason käytöstä [frontend-määrityksen](../../install_setup/frontend-config/) `mapWikidata`-asetuksella.
:::
