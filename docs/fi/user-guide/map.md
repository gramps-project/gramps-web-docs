---
title: Kartta
description: Miten voit tutkia sukupuusi paikkoja Gramps Webin kartalla historiallisten karttojen, mukautettujen peittokuvien ja aikajanan avulla.
---

Kartta-sivulla kaikki sukupuusi paikat näytetään interaktiivisina merkkeinä maantieteellisellä kartalla. Sivulle pääsee sivupalkista.

## Paikkamerkit

Kartalla näytetään vain paikat, joiden GPS-koordinaatit on tallennettu Gramps-tietokantaan. Koordinaatittomat paikat jätetään huomaamatta pois. GPS-koordinaatit voi määrittää paikan tietosivulla (muokkaa paikkaa ja täytä leveys- ja pituusastekentät).

:::tip
Jos monet paikoistasi puuttuvat kartalta, avaa paikan tietosivu ja tarkista, onko leveys- ja pituusaste määritetty. Voit lisätä tai korjata koordinaatit suoraan paikan muokkausnäkymässä.
:::

Jokainen koordinaatillinen paikka näytetään merkkinä. Kun napsautat merkkiä, avautuu yhteenvetokortti, jossa näkyvät paikan nimi sekä siihen linkitetyt tapahtumat ja henkilöt. Avaa paikan koko tietosivu napsauttamalla kortissa paikan nimeä.

## Haku

Kartan vasemmassa yläkulmassa oleva hakukenttä hakee kirjoittaessasi ja ryhmittelee tulokset kolmen otsikon alle:

- **Paikat** – sukupuusi paikat. Kun valitset paikan, kartta siirtyy sen kohdalle ja sen merkki korostetaan.
- **Henkilöt** – sukupuusi henkilöt. Kun valitset henkilön, kartta siirtyy henkilönäkymään, joka kuvataan [jäljempänä](#henkilön-seuraaminen-kartalla).
- **Ulkoiset** – sijainnit [OpenStreetMapista](https://www.openstreetmap.org/) kaikkialta maailmasta. Kun valitset sijainnin, kartta siirtyy kyseiseen sijaintiin ja zoomautuu siihen; tämä ei suodata sukupuusi paikkoja eikä muuta niitä.

Ulkoisista tuloksista on hyötyä myös paikan koordinaatteja lisättäessä: voit etsiä sijainnin täältä nähdäksesi, missä se on, ennen kuin syötät sen leveys- ja pituusasteen.

## Henkilön seuraaminen kartalla

Kun valitset henkilön joko kartan hakukentästä tai henkilön tietosivulla olevalla **Avaa kartalla** -painikkeella, näet kyseisen henkilön tapahtumiin liittyvät paikat – mukaan lukien hänen perheidensä tapahtumat, kuten avioliitot – yhdistettyinä viivoilla aikajärjestyksessä. Kunkin viivan pienet nuolet osoittavat kulkusuunnan, joten voit seurata henkilön elämää syntymästä kuolemaan kartalla.

Henkilökortin kohta **Esivanhemmat** lisää kaikkien hänen esivanhempiensa tapahtumat.

Myös paikan tietosivulla olevissa paikoissa on **Avaa kartalla** -painike, joka avaa kartan keskitettynä kyseiseen paikkaan.

## Aikajana

Sivun alareunassa oleva aikajana suodattaa näytettävät paikkamerkit niihin liittyvien tapahtumien vuoden perusteella:

- Valitse vuosi vetämällä kahvaa.
- Näkyviin tulevat vain paikat, jotka on yhdistetty valitulle ajanjaksolle sijoittuviin tapahtumiin.
- Tämän avulla voit jäljittää, missä esivanhempasi asuivat tiettynä historian ajankohtana.

## Karttatasot

Tasojen vaihtopainikkeella (pinottujen tasojen kuvake vasemmassa alakulmassa) voit valita kahdesta peruskartasta. Niiden alla näytetään omat karttatasosi kohdassa ”Omat kartat” (katso [Mukautetut karttapeittokuvat](#mukautetut-karttapeittokuvat) ja [Paikkojen karttatiedostot](#paikkojen-karttatiedostot)) sekä [Wikidatan rakennukset](#wikidatan-rakennukset) -taso kohdassa ”Ulkoiset”. Kukin taso voidaan ottaa käyttöön tai poistaa käytöstä erikseen.

Molempien peruskarttojen nimet näytetään siinä kielessä, jonka olet valinnut Gramps Webissä, jos karttatiedoilla on nimi kyseisellä kielellä, ja muussa tapauksessa paikallisella nimellä.

### Peruskartta

Oletustaso, jonka tarjoaa [OpenFreeMap](https://openfreemap.org) (Liberty-tyyli vaaleassa tilassa ja tumma tyyli tummassa tilassa). Tämä on nykyaikainen yleiskartta, joka soveltuu paikkojen paikantamiseen.

### Historiallinen kartta

Vaihtaa peruskartaksi [OpenHistoricalMapin](https://www.openhistoricalmap.org) (OHM), yhteisölähtöisen projektin, joka kartoittaa maailmaa sellaisena kuin se oli eri ajankohtina – sitä voi ajatella OpenStreetMapin historiallisena vastineena.

Kun Historiallinen kartta -taso on aktiivinen, aikajana suodattaa myös itse karttatiilet: OHM näyttää kartan sellaisena kuin se oli valittuna vuonna, joten nykyisten sijaan näytetään historialliset rajat, paikannimet ja kohteet. Näin voit nähdä sekä esivanhempasi sijainnin että sen aikaisen maantieteellisen ja poliittisen kontekstin yhdessä näkymässä.

:::note
OpenHistoricalMapin kattavuus vaihtelee alueen ja ajanjakson mukaan. Alueilla tai aikakausina, joista on vähän sisältöä, historialliset tiedot voivat olla suppeita. Jos huomaat puuttuvia tai virheellisiä historiallisia tietoja, harkitse [OpenHistoricalMapiin osallistumista](https://www.openhistoricalmap.org) – se on avoin yhteisöprojekti, jota kuka tahansa voi muokata.
:::

### Lämpökartta

Kohdassa **Paikat** tasojen vaihtaja voi näyttää merkkien sijaan lämpökartan. Kukin paikka saa painoarvon suodattimia ja aikajanaa vastaavien tapahtumiensa lukumäärän, ei henkilöiden lukumäärän perusteella. Kun zoomaat yksittäisten kaupunkien tasolle, lämpökartta vaihtuu merkeiksi.

## Mukautetut karttapeittokuvat

Sisäänrakennettujen peruskarttatasojen lisäksi voit muuttaa minkä tahansa skannatun historiallisen karttakuvan – joka on tallennettu Grampsiin **Media**-objektina – mukautetuksi peittokuvaksi, joka sijoitetaan reaaliaikaisen kartan päälle. Tämä on hyödyllistä, kun haluat verrata vanhojen kaupunkisuunnitelmien, pitäjänkarttojen tai tiluskarttojen skannauksia suoraan nykyaikaiseen tai historialliseen maantieteeseen.

### Kuvan georeferointi

1. Avaa skannatun karttakuvan mediaobjekti ja siirry muokkaustilaan.
2. Avaa ”Kartta”-välilehti ja napsauta **Muokkaa koordinaatteja**. Näkyviin tulee georeferointivalintaikkuna, jossa kuva ja kartta ovat rinnakkain.
3. Napsauta **Valitse piste kartalta** ja napsauta sitten kartalta sijaintia, jota kuvan pisteen tulee vastata. Kuva sijoitetaan kartalle ensimmäisen kerran heti, kun piste on valittu.
4. Muuta kuvan kokoa **Skaala**-liukusäätimellä ja näe pohjakartta sen läpi sijoittelun aikana **Peittävyys**-liukusäätimellä.
5. Napsauta **Kohdista kuva** ja napsauta karttaa uudelleen siirtääksesi kuvaa niin, että kiinnitetty piste kohdistuu täsmällisesti.
6. Toista skaalaus-, peittävyys- ja kohdistusvaiheet, kunnes kuva vastaa alla olevaa maantiedettä, ja tallenna.

Taustalla tämä tallentaa kuvan kulmakoordinaatit mediaobjektin `map:bounds`-määritteeseen.

### Peittokuvien tarkasteleminen Kartta-sivulla

Kun mediaobjekti on georeferoitu tällä tavalla, se tulee automaattisesti käytettäväksi vaihdettavana tasona Kartta-sivulla. Avaa tasojen vaihtaja (pinottujen tasojen kuvake vasemmassa alakulmassa), niin voit näyttää tai piilottaa kunkin peittokuvan erikseen peruskartasta riippumatta. Peittokuvat luetellaan mediaobjektin otsikon mukaan.

Kunkin peittokuvan nimen alla on peittävyysliukusäädin, jonka avulla näet pohjakartan peittokuvan läpi.

## Paikkojen karttatiedostot

Paikkoihin voi liittää karttatiedostoja mediaobjekteina – esimerkiksi pitäjän, piirikunnan tai tilan rajoja tai reitin. Tuettuja ovat KML- (`.kml`), GeoJSON- (`.geojson`) ja GPX- (`.gpx`) tiedostot.

Kun valitset paikan kartalta, sen karttatiedostot piirretään kartan päälle käyttäen tiedostoon tallennettuja värejä, jos niitä on. Tämä toimii myös koordinaatittomilla paikoilla: kartta zoomautuu silloin tiedostojen kattamalle alueelle. Kun paikka on valittuna, sen tiedostot luetellaan tasojen vaihtajassa kohdassa ”Omat kartat”, jossa voit poistaa kunkin niistä käytöstä.

Voit lisätä karttatiedoston paikkaan lisäämällä sen paikan galleriaan kuten minkä tahansa muun [mediatiedoston](../media/).

## Wikidatan rakennukset

”Wikidatan rakennukset” -taso näyttää [Wikidataan](https://www.wikidata.org/) tallennettuja rakennuksia, kuten kirkkoja, maatiloja tai kaupunkitaloja. Taso on oletusarvoisesti poissa käytöstä, ja voit ottaa sen käyttöön tasojen vaihtajassa kohdassa ”Ulkoiset”. Rakennukset näytetään vain, kun karttaan on zoomattu riittävästi. Kun aikajana on aktiivinen, näytetään vain valittuna ajankohtana olemassa olleet rakennukset.

Napsauta rakennusta nähdäksesi sen Wikidata-tiedot, kuten rakennus- tai purkamisajankohdan, osoitteet, asukkaat ja omistajat.

### Rakennuksen tallentaminen paikkana

Objekteja lisäävät käyttäjät näkevät rakennuksen tiedoissa **Tallenna paikkana** -painikkeen. Se avaa uuden paikan lomakkeen, joka on esitäytetty rakennuksenkielisellä nimellä, paikkatyypillä (`Farm` maatiloille ja muussa tapauksessa `Building`), koordinaateilla sekä linkillä Wikidata-kohteeseen. Täytä lomake esimerkiksi valitsemalla ympäröivä paikka ja tallenna se.

Jos sukupuusi paikka on samassa sijainnissa kuin rakennus, painikkeessa lukee sen sijaan **Avaa tallennettu paikka**, ja se näyttää kyseisen paikan.

:::note
Palvelimen ylläpitäjä voi poistaa Wikidatan rakennukset -tason käytöstä [käyttöliittymän asetusten](../../install_setup/frontend-config/) `mapWikidata`-valinnalla.
:::
