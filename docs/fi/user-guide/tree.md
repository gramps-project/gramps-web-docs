---
title: Sukupuu
description: 'Miten voit tarkastella ja käyttää Gramps Webin interaktiivisia sukupuukaavioita: esivanhempipuu, jälkeläispuu, tiimalasikaavio, sukulaisuussuhdekaavio, viuhkakaavio ja elinajat.'
---

Sukupuu-sivu on käytettävissä sivupalkista, ja siinä näkyvät valittuun henkilöön keskitetyt interaktiiviset kaaviot. Sivun yläreunassa olevilla välilehdillä on käytettävissä kuusi kaaviotyyppiä.

## Aloitushenkilön valitseminen

Kaikki kaaviot alkavat henkilöstä, joka on tällä hetkellä valittuna puussa (näkyy työkalupalkissa). Keskelle asetettu henkilö korostetaan varjostuksella. Siirry takaisin kotihenkilöösi **Kotihenkilö**-painikkeella tai palaa aiemmin tarkastelemaasi henkilöön **Takaisin**-painikkeella. Kun napsautat henkilökorttia missä tahansa kaaviossa, kaavio keskitetään kyseiseen henkilöön.

Jos kotihenkilöä ei ole määritetty, sivulla näkyy **Aseta kotihenkilö** -painike, jolla voit etsiä henkilön ja valita sen suoraan. Jos puussa ei vielä ole henkilöitä, Editor-roolin tai sitä korkeamman roolin käyttäjät näkevät sen sijaan **Uusi henkilö** -painikkeen – tyhjään puuhun luodusta ensimmäisestä henkilöstä tulee automaattisesti kotihenkilösi, joten kaavio näkyy heti.

## Kaaviotyypit

### Esivanhempipuu

Sukupuukaavio, jossa näkyvät valitun henkilön esivanhemmat. Vanhemmat näkyvät vasemmalla (tai oikealla asettelusta riippuen), isovanhemmat kauempana ja niin edelleen.

### Jälkeläispuu

Näyttää valitun henkilön jälkeläiset – lapset, lapsenlapset ja niin edelleen.

### Tiimalasikaavio

Yhdistää valitun henkilön yläpuolella olevat esivanhemmat ja alapuolella olevat jälkeläiset yhteen näkymään.

### Sukulaisuussuhdekaavio

Näyttää valitun henkilön ja hänen sukulaisensa kaikkiin suuntiin [asetuksissa](#chart-preferences) määritettyyn **Suurin sukulaisuusetäisyys** -arvoon asti.

Jos haluat nähdä, miten kaksi henkilöä ovat sukua toisilleen, valitse toinen henkilö työkalupalkin **Yhteys toiseen henkilöön** -painikkeella. Tällöin kaaviossa näkyvät vain kahden henkilön välisten lyhyimpien sukulaisuussuhdeketjujen henkilöt, mukaan lukien avioliiton kautta syntyvät yhteydet. **Vain verisukulaiset** rajoittaa yhteydet syntyperän kautta kulkeviin yhteyksiin, joten myös adoptio-, uusperhe- ja sijaisvanhempisuhteet jätetään pois. Henkilön sivulla oleva sukulaisuussuhde kotihenkilöösi on linkki tähän kaavioon. Molemmat edellyttävät Gramps Web API:n versiota 3.27 tai uudempaa.

Jokainen pari yhdistetään kumppanien väliin sijoitetulla pienellä perhesolmulla. Vie hiiren osoitin sen päälle tai napsauta tai napauta sitä nähdäksesi perheen tiedot – esimerkiksi avioliiton päivämäärän ja paikan sekä lapset – poistumatta kaaviosta. Esikatselun **Avaa**-painike vie perheen sivulle. Avioliitossa olemattoman parin solmun reunaviiva on katkoviiva.

:::note
Sama henkilö voi näkyä kaaviossa useammin kuin kerran – esimerkiksi silloin, kun joku on ollut naimisissa useita kertoja ja näkyy useissa perheyksiköissä. Tämä on tarkoituksellista, ei virhe.
:::

### Viuhkakaavio

Pyöreä sukupuukaavio. Esivanhemmat säteilevät ulospäin keskellä olevasta valitusta henkilöstä.

Jos haluat nähdä myös henkilön kumppanin ja lapset, määritä [asetuksissa](#chart-preferences) **Viuhkakaavion tyyppi** -asetukseksi **Kaksisuuntainen viuhkakaavio**. Jos henkilöllä on useita perheitä tai enemmän lapsia kuin näkymään mahtuu, kumppanin tai lasten vieressä oleva välilehti avaa valikon, josta voit valita.

Työkalupalkin **Väri**-painike värittää segmentit kunkin henkilön ominaisuuden perusteella: tapahtumien tai muistiinpanojen määrä, syntymävuosi, kuolinvuosi, ikä, sukunimi, uskonto tai esivanhempien esiintymistiheys (kuinka usein henkilö näkyy kaaviossa). Sukunimen perusteella värittämisessä käytetään henkilön syntymänimen sukunimeä tai ensisijaisen nimen sukunimeä, jos syntymänimeä ei ole. Poista väritys tyhjentämällä valitun värin näyttävä tunniste.

### Elinajat

Näyttää valitun henkilön, hänen esivanhempiensa ja lastensa elämät palkkeina yhteisellä aika-akselilla, jotta voit nähdä, ketkä olivat elossa samaan aikaan.

- Palkki haalistuu kohdassa, jossa päivämäärä on epävarma tai puuttuu, ja `~` merkitsee tällaisesta päivämäärästä lasketun iän.
- Yli 100 vuotta sitten syntyneen henkilön katsotaan kuolleen, vaikka kuolemaa ei olisi merkitty.
- Vierityspyörällä voit vierittää henkilöiden luetteloa. Lähennä aika-akselia pitämällä Ctrl-näppäintä (tai Cmd-näppäintä) painettuna vierittämisen aikana tai käyttämällä zoomauspainikkeita.

## Siirtyminen sukulaisiin ja haarojen laajentaminen

Esivanhempipuussa ja viuhkakaaviossa valitulla henkilöllä on nuolipainike, joka avaa valikon hänen lapsistaan. Jälkeläispuussa se avaa valikon henkilön vanhemmista. Kun valitset henkilön valikosta, kaavio keskitetään häneen.

Esivanhempipuussa, jälkeläispuussa ja tiimalasikaaviossa kaavion reunalla olevilla henkilöillä, joiden vanhempia tai lapsia ei näytetä, on nuoli sillä puolella, johon heidän haaransa jatkuu. Napsauttamalla sitä lisäät haaraan yhden sukupolven, kun taas valittu henkilö pysyy samana. Näin voit esimerkiksi tarkastella kaikkia isovanhempia ja seurata sitten vain yhtä linjaa vielä taaksepäin. Laajennetut haarat nollataan, kun valitset toisen henkilön tai vaihdat toiseen kaavioon.

## Navigointiohjaimet

Kaikilla kaaviotyypeillä on seuraavat painikkeet sisältävä työkalupalkki:

- **Kotihenkilö** – palaa kotihenkilöösi
- **Takaisin** – palaa aiemmin keskelle asetettuun henkilöön
- **Henkilön tiedot** – avaa keskelle tällä hetkellä asetetun henkilön täydellisen profiilisivun
- **Asetukset** – avaa valintaikkunan kaaviokohtaisten näyttöasetusten säätämistä varten (katso alla)

Kaikissa kaavioissa tuetaan **panorointia** (napsauta ja vedä) sekä [Elinajat](#lifespans)-kaaviota lukuun ottamatta **zoomausta** vierityspyörällä tai nipistämällä.

## Kaavioasetukset

**Asetukset**-valintaikkunassa (työkalupalkin hammasrataskuvake) voit säätää seuraavia asetuksia kaaviotyypistä riippuen:

- **Esivanhempien sukupolvien enimmäismäärä** – näytettävien esivanhempien sukupolvien määrä
- **Jälkeläisten sukupolvien enimmäismäärä** – näytettävien jälkeläisten sukupolvien määrä
- **Suurin sukulaisuusetäisyys** – sukulaisuussuhdekaaviota varten: kuinka monen sukulaisuussuhdeyhteyden päässä valitusta henkilöstä olevat henkilöt näytetään. Suuret arvot voivat hidastaa kaavion latautumista suurissa puissa.
- **Näytettävien kuvien enimmäismäärä** – rajoittaa kaaviossa suorituskyvyn parantamiseksi näytettävien profiilikuvien määrää
- **Nimien näyttömuoto** – määrittää, miten nimet näytetään henkilökorteissa

Palauta oletukset napsauttamalla **Palauta** tai ota muutokset käyttöön napsauttamalla **Sulje**.

Kaavioasetukset tallennetaan selaimen paikalliseen tallennustilaan, joten ne säilyvät istuntojen välillä samalla laitteella.

## Oletuskaaviotyyppi

Kun avaat Sukupuu-sivun ensimmäisen kerran, näytettävän kaaviotyypin voi määrittää [Käyttäjäasetuksissa](../settings/). Valitsemasi oletus koskee kaikkia laitteitasi.

## Puun muokkaaminen

Editor-roolin tai sitä korkeamman roolin käyttäjät voivat lisätä henkilöitä suoraan Esivanhempipuusta ja linkittää heitä toisiinsa. Lisätietoja on kohdassa [Sukupuun muokkaaminen](../tree-edit/).
