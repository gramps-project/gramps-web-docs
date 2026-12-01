---
title: Kartta
description: Miten voit tutkia sukupuusi paikkoja Gramps Webin kartalla historiallisten karttojen, mukautettujen peittokuvien ja aikajanan avulla.
---

Kartta-sivulla näkyvät kaikki sukupuusi paikat interaktiivisina merkkeinä maantieteellisellä kartalla. Pääset sivulle sivupalkista.

## Paikkamerkit

Kartalla näytetään vain paikat, joille on tallennettu GPS-koordinaatit Gramps-tietokantaan. Koordinaatittomat paikat jätetään hiljaisesti pois. Voit asettaa GPS-koordinaatit paikan tietosivulla (muokkaa paikkaa ja täytä leveys- ja pituusastekentät).

:::tip
Jos monet paikoistasi puuttuvat kartalta, avaa paikan tietosivu ja tarkista, onko leveys- ja pituusaste asetettu. Voit lisätä tai korjata koordinaatit suoraan paikan muokkausnäkymässä.
:::

Jokainen koordinaatit sisältävä paikka näytetään merkkinä. Kun napsautat merkkiä, avautuu yhteenvetokortti, jossa näkyvät paikan nimi sekä siihen linkitetyt tapahtumat ja henkilöt. Avaa koko paikan tietosivu napsauttamalla kortissa paikan nimeä.

## Haku

Kartan vasemman yläkulman hakukenttä hakee kirjoittaessasi ja ryhmittelee tulokset kolmen otsikon alle:

- **Paikat** – sukupuusi paikat. Kun valitset paikan, kartta siirtyy sen kohdalle ja sen merkki korostetaan.
- **Henkilöt** – sukupuusi henkilöt. Kun valitset henkilön, kartta siirtyy alla kohdassa [Henkilön seuraaminen kartalla](#following-a-person-across-the-map) kuvattuun henkilönäkymään.
- **Ulkoinen** – sijainnit [OpenStreetMapista](https://www.openstreetmap.org/) kaikkialta maailmasta. Kun valitset sijainnin, kartta siirtyy kyseiseen paikkaan ja lähentää näkymää siihen; tämä ei suodata sukupuusi paikkoja eikä muuta niitä.

Ulkoiset tulokset ovat hyödyllisiä myös lisätessäsi koordinaatteja paikalle: voit etsiä sijainnin täältä nähdäksesi, missä se sijaitsee, ennen kuin syötät sen leveys- ja pituusasteen.

## Henkilön seuraaminen kartalla

Kun valitset henkilön – joko kartan hakukentästä tai henkilön tietosivulla olevalla **Avaa kartalla** -painikkeella – näet kyseisen henkilön tapahtumiin liittyvät paikat, mukaan lukien hänen perheidensä tapahtumat, kuten avioliitot, yhdistettyinä viivoilla aikajärjestyksessä. Kunkin viivan varrella olevat pienet nuolet ilmaisevat kulkusuunnan, joten voit seurata henkilön elämää syntymästä kuolemaan kartalla.

Myös paikan tietosivulla olevissa paikoissa on **Avaa kartalla** -painike, joka avaa kartan keskitettynä kyseiseen paikkaan.

## Aikajana

Sivun alareunassa oleva aikajana suodattaa näytettävät paikkamerkit niihin liittyvien tapahtumien vuoden perusteella:

- Valitse vuosi vetämällä kahvaa.
- Näkyviin tulevat vain paikat, jotka on linkitetty valittuun ajanjaksoon sijoittuviin tapahtumiin.
- Tämän avulla voit selvittää, missä esi-isäsi ja -äitisi asuivat tiettynä ajankohtana historiassa.

## Karttatasot

Tasojen vaihtopainikkeella (päällekkäisten tasojen kuvake, vasen alakulma) voit valita kahdesta peruskartasta. Niiden alapuolella luetellaan omat karttatasosi kohdassa ”Omat kartat” (katso [Mukautetut karttapeittokuvat](#custom-map-overlays) ja [Paikkojen karttatiedostot](#map-files-of-places)) sekä [Wikidatan rakennukset](#wikidata-buildings) -taso kohdassa ”Ulkoinen”. Jokaisen näistä voi ottaa käyttöön tai poistaa käytöstä.

Molempien peruskarttojen nimet näytetään sillä kielellä, jonka valitsit Gramps Webissä, jos karttatiedoilla on nimi kyseisellä kielellä, ja muutoin paikallisella nimellä.

### Peruskartta

Oletustaso, jonka tarjoaa [OpenFreeMap](https://openfreemap.org) (vaalea tila käyttää Liberty-tyyliä ja tumma tila tummaa tyyliä). Tämä on nykyaikainen yleiskartta, joka soveltuu paikkojen paikantamiseen.

### Historiallinen kartta

Vaihtaa peruskartan [OpenHistoricalMapiin](https://www.openhistoricalmap.org) (OHM), yhteisölähtöiseen projektiin, joka kartoittaa maailmaa sellaisena kuin se oli eri ajankohtina – ajattele sitä OpenStreetMapin historiallisena vastineena.

Kun Historiallinen kartta -taso on aktiivinen, aikajana suodattaa myös karttaruudut: OHM näyttää kartan sellaisena kuin se oli valittuna vuonna, joten nykyaikaisten sijaan näytetään historialliset rajat, paikannimet ja kohteet. Näin voit nähdä sekä esi-isäsi tai -äitisi sijainnin että sen aikaisen maantieteellisen ja poliittisen asiayhteyden samassa näkymässä.

:::note
OpenHistoricalMapin kattavuus vaihtelee alueen ja ajanjakson mukaan. Alueilla tai aikakausina, joilla on vähän osallistujia, historialliset tiedot voivat olla suppeita. Jos huomaat puuttuvia tai virheellisiä historiallisia tietoja, harkitse [osallistumista OpenHistoricalMapiin](https://www.openhistoricalmap.org) – se on avoin yhteisöprojekti, jota kuka tahansa voi muokata.
:::

## Mukautetut karttapeittokuvat

Sisäänrakennettujen peruskarttatasojen lisäksi voit muuttaa minkä tahansa skannatun historiallisen karttakuvan – joka on tallennettu Grampsiin **Media**-objektina – mukautetuksi peittokuvaksi, joka sijoitetaan reaaliaikaisen kartan päälle. Tämä on hyödyllistä, kun haluat verrata vanhojen asemakaavojen, pitäjänkarttojen tai tiluskarttojen skannauksia suoraan nykyaikaiseen tai historialliseen maantieteeseen.

### Kuvan georeferointi

1. Avaa skannatun karttakuvan mediaobjekti ja siirry muokkaustilaan.
2. Avaa ”Kartta”-välilehti ja napsauta **Muokkaa koordinaatteja**. Tämä avaa georeferointivalintaikkunan, jossa kuva ja kartta näkyvät vierekkäin.
3. Napsauta **Valitse piste kartalta** ja napsauta sitten kartalta sijaintia, jota kuvan pisteen tulee vastata. Kuva sijoitetaan kartalle ensimmäisen kerran heti, kun piste on valittu.
4. Muuta kuvan kokoa **Skaala**-liukusäätimellä ja tarkastele peruskarttaa sen läpi **Peittävyys**-liukusäätimen avulla sijoittelun aikana.
5. Napsauta **Kohdista kuva** ja napsauta karttaa uudelleen siirtääksesi kuvaa niin, että kiinnitetty piste osuu tarkasti kohdalleen.
6. Toista skaalaus-, peittävyys- ja kohdistusvaiheet, kunnes kuva vastaa alla olevaa maantiedettä, ja tallenna.

Taustalla tämä tallentaa kuvan kulmakoordinaatit mediaobjektin `map:bounds`-määritteeseen.

### Peittokuvien tarkasteleminen Kartta-sivulla

Kun mediaobjekti on georeferoitu tällä tavalla, se tulee automaattisesti käytettäväksi vaihdettavana tasona Kartta-sivulla. Avaa tasojen vaihtaja (päällekkäisten tasojen kuvake, vasen alakulma), niin voit näyttää tai piilottaa jokaisen peittokuvan erikseen peruskartasta riippumatta. Peittokuvat luetellaan mediaobjektin otsikon mukaan.

Kunkin peittokuvan nimen alla on peittävyysliukusäädin, jonka avulla voit tarkastella peruskarttaa sen läpi.

## Paikkojen karttatiedostot

Paikkoihin voidaan liittää karttatiedostoja mediaobjekteina – esimerkiksi pitäjän, alueen tai tilan rajoja tai reitti. Tuettuja ovat KML- (`.kml`), GeoJSON- (`.geojson`) ja GPX-tiedostot (`.gpx`).

Kun valitset paikan kartalta, sen karttatiedostot piirretään kartan päälle käyttäen tiedostoon tallennettuja värejä, jos niitä on. Tämä toimii myös koordinaatittomilla paikoilla: tällöin kartta lähentää tiedostojen kattamalle alueelle. Kun paikka on valittuna, sen tiedostot luetellaan tasojen vaihtajassa kohdassa ”Omat kartat”, jossa voit poistaa kunkin niistä käytöstä.

Voit lisätä karttatiedoston paikkaan lisäämällä sen paikan galleriaan kuten minkä tahansa muun [mediatiedoston](../media/).

## Wikidatan rakennukset

”Wikidatan rakennukset” -taso näyttää [Wikidataan](https://www.wikidata.org/) tallennettuja rakennuksia, kuten kirkkoja, maatiloja tai kaupunkitaloja. Taso on oletuksena poissa käytöstä, ja voit ottaa sen käyttöön tasojen vaihtajassa kohdassa ”Ulkoinen”. Rakennukset näytetään vain, kun karttaa on lähennetty riittävästi. Kun aikajana on aktiivinen, näytetään vain valittuna ajankohtana olemassa olleet rakennukset.

Napsauta rakennusta nähdäksesi sen tiedot Wikidatasta, kuten rakennus- tai purkamisajankohdan, osoitteet, asukkaat ja omistajat.

### Rakennuksen tallentaminen paikkana

Objekteja lisäävät käyttäjät näkevät rakennuksen tiedoissa **Tallenna paikkana** -painikkeen. Se avaa uuden paikan lomakkeen, joka on esitäytetty rakennuksenkielisellä nimellä, paikkatyypillä (`Farm` maatiloille ja muutoin `Building`), koordinaateilla sekä linkillä Wikidata-kohteeseen. Täydennä lomake esimerkiksi valitsemalla ympäröivä paikka ja tallenna se.

Jos puusi paikka sijaitsee samassa paikassa kuin rakennus, painikkeen tekstinä on sen sijaan **Avaa tallennettu paikka**, ja se näyttää kyseisen paikan.

:::note
Palvelimen ylläpitäjä voi poistaa Wikidatan rakennukset -tason käytöstä [käyttöliittymän määritysten](../../install_setup/frontend-config/) `mapWikidata`-asetuksella.
:::
