---
title: Sukupuu
description: 'Gramps Webin interaktiivisten sukupuukaavioiden tarkastelu ja navigointi: esivanhempien puu, jälkeläisten puu, tiimalasikaavio, sukulaisuussuhdekaavio, viuhkakaavio ja elinajat.'
---

Sukuu-sivu on käytettävissä sivupalkista, ja se näyttää valittuun henkilöön keskittyviä interaktiivisia kaavioita. Sivun yläreunan välilehdillä on käytettävissä kuusi kaaviotyyppiä.

## Aloitushenkilön valitseminen

Kaikki kaaviot alkavat henkilöstä, joka on parhaillaan valittuna puussa (näkyy työkalupalkissa). Kulloinkin keskellä oleva henkilö korostetaan varjostuksella. Siirry takaisin kotihenkilöösi **Home Person** -painikkeella tai palaa aiemmin tarkasteltuun henkilöön **Back**-painikkeella. Kun napsautat henkilön korttia missä tahansa kaaviossa, kaavio keskitetään kyseiseen henkilöön.

Jos kotihenkilöä ei ole asetettu, sivulla näkyy **Set Home Person** -painike, jolla voit hakea henkilön ja valita hänet suoraan. Jos puussa ei vielä ole henkilöitä, Editor-roolin tai sitä korkeamman roolin käyttäjät näkevät sen sijaan **New Person** -painikkeen – tyhjään puuhun ensimmäisenä luodusta henkilöstä tulee automaattisesti kotihenkilösi, joten kaavio näytetään heti.

## Kaaviotyypit

### Esivanhempien puu

Sukututkimuskaavio, joka näyttää valitun henkilön esivanhemmat. Vanhemmat näkyvät vasemmalla (tai oikealla asettelusta riippuen), isovanhemmat kauempana ja niin edelleen.

### Jälkeläisten puu

Näyttää valitun henkilön jälkeläiset – lapset, lapsenlapset ja niin edelleen.

### Tiimalasikaavio

Yhdistää valitun henkilön yläpuolella olevat esivanhemmat ja alapuolella olevat jälkeläiset yhteen näkymään.

### Sukulaisuussuhdekaavio

Näyttää valitun henkilön sukulaiset kaikkiin suuntiin enintään [asetuksissa](#chart-preferences) määritettyyn **Max Degree of Separation** -arvoon asti.

Jos haluat nähdä, miten kaksi henkilöä liittyvät toisiinsa, valitse toinen henkilö työkalupalkin **Connection to another person** -painikkeella. Kaaviossa näytetään tällöin vain henkilöt kahden henkilön välisten lyhimpien sukulaisuusketjujen varrella, myös avioliiton kautta kulkevat yhteydet. **Blood relatives only** rajoittaa yhteydet biologiseen sukulaisuuteen, joten myös adoptio-, uusperhe- ja sijaisperhesuhteet jätetään pois. Henkilön sivulla kotihenkilöösi liittyvä sukulaisuussuhde on linkki tähän kaavioon. Molemmat edellyttävät Gramps Web API:n versiota 3.27 tai uudempaa.

Jokainen pari yhdistetään kumppanien välissä olevalla pienellä perhesolmulla. Kun viet hiiren sen päälle tai napsautat tai napautat sitä, näet perheen tiedot – kuten avioliiton päivämäärän ja paikan sekä lapset – poistumatta kaaviosta. Esikatselun **Open**-painike avaa perheen sivun. Avioliitossa olemattoman parin solmun reunaviiva on katkoviiva.

:::note
Sama henkilö voi näkyä kaaviossa useammin kuin kerran – esimerkiksi jos henkilö on ollut naimisissa useita kertoja ja esiintyy useissa perheyksiköissä. Tämä on tarkoituksellista, ei virhe.
:::

### Viuhkakaavio

Pyöreä sukututkimuskaavio. Esivanhemmat säteilevät ulospäin keskellä olevasta valitusta henkilöstä.

Jos haluat nähdä myös henkilön kumppanin ja lapset, aseta [asetuksissa](#chart-preferences) **Fan chart type** -arvoksi **2-Way Fan Chart**. Jos henkilöllä on useita perheitä tai lapsia on liikaa mahtuakseen näkymään, kumppanin tai lasten vieressä oleva välilehti avaa valikon, josta voit valita.

Työkalupalkin **Color**-painike värittää segmentit kunkin henkilön ominaisuuden perusteella: tapahtumien tai muistiinpanojen lukumäärän, syntymävuoden, kuolinvuoden, iän, sukunimen, uskonnon tai esivanhempien esiintymistiheyden (kuinka usein henkilö näkyy kaaviossa). Sukunimen perusteella väritettäessä käytetään henkilön syntymänimen sukunimeä tai ensisijaisen nimen sukunimeä, jos syntymänimeä ei ole. Poista väritys tyhjentämällä valitun värin näyttävä tunniste.

### Elinajat

Näyttää valitun henkilön, hänen esivanhempiensa ja lastensa elämänpituudet palkkeina yhteisellä aika-akselilla, jotta näet, ketkä olivat elossa samaan aikaan.

- Palkki häivytetään kohdasta, jossa päivämäärä on epävarma tai puuttuu, ja `~` merkitsee tällaisesta päivämäärästä laskettua ikää.
- Yli 100 vuotta sitten syntyneen henkilön katsotaan kuolleen, vaikka kuolemaa ei olisi kirjattu.
- Vierityspyörällä voit vierittää henkilöiden välillä. Lähennä tai loitonna aika-akselia pitämällä Ctrl-näppäintä (tai Cmd-näppäintä) painettuna vierityksen aikana tai käyttämällä zoomauspainikkeita.

## Siirtyminen sukulaisiin ja haarojen laajentaminen

Esivanhempien puussa ja viuhkakaaviossa valitulla henkilöllä on nuolipainike, joka avaa hänen lastensa valikon. Jälkeläisten puussa se avaa sen sijaan hänen vanhempiensa valikon. Kun valitset henkilön valikosta, kaavio keskitetään häneen.

Esivanhempien puussa, jälkeläisten puussa ja tiimalasikaaviossa kaavion reunalla olevilla henkilöillä, joiden vanhempia tai lapsia ei näytetä, on nuoli sillä puolella, jossa heidän haaransa jatkuu. Sen napsauttaminen lisää haaraan yhden sukupolven, mutta valittu henkilö pysyy samana. Näin voit esimerkiksi tarkastella kaikkia isovanhempia ja seurata sitten vain yhtä linjaa vielä taaksepäin. Laajennetut haarat nollataan, kun valitset toisen henkilön tai vaihdat kaaviota.

## Navigointiohjaimet

Kaikilla kaaviotyypeillä on seuraavilla painikkeilla varustettu työkalupalkki:

- **Home Person** – siirry takaisin kotihenkilöösi
- **Back** – palaa aiemmin keskitettynä olleeseen henkilöön
- **Person Details** – avaa parhaillaan keskitetyn henkilön täydellisen profiilisivun
- **Preferences** – avaa valintaikkunan kaaviokohtaisten näyttöasetusten säätämistä varten (katso alla)

Kaikki kaaviot tukevat **panorointia** (napsauta ja vedä) sekä [Elinajat](#lifespans)-kaaviota lukuun ottamatta **zoomausta** vierityspyörällä tai nipistämällä.

## Kaavioasetukset

**Preferences**-valintaikkunassa (työkalupalkin hammasratas-kuvake) voit säätää seuraavia asetuksia kaaviotyypin mukaan:

- **Max Ancestor Generations** – näytettävien esivanhempien sukupolvien enimmäismäärä
- **Max Descendant Generations** – näytettävien jälkeläisten sukupolvien enimmäismäärä
- **Max Degree of Separation** – Sukulaisuussuhdekaaviota varten, kuinka monen sukulaisuusyhteyden päässä valitusta henkilöstä olevat henkilöt näytetään. Suuret arvot voivat hidastaa kaavion latautumista suurissa puissa.
- **Max Number of Images displayed** – rajoittaa kaaviossa suorituskyvyn vuoksi näytettävien profiilikuvien määrää
- **Name Display Format** – määrittää, miten nimet näytetään henkilökorteissa

Palauta oletukset napsauttamalla **Reset** tai ota muutokset käyttöön napsauttamalla **Close**.

Kaavioasetukset tallennetaan selaimen paikalliseen tallennustilaan, joten ne säilyvät istuntojen välillä samalla laitteella.

## Oletuskaaviotyyppi

Kun avaat Sukupuu-sivun ensimmäisen kerran, näytettävä kaaviotyyppi voidaan määrittää [Käyttäjäasetuksissa](../settings/). Se tallennetaan selaimeesi, joten sinun on valittava se uudelleen muilla laitteilla.

## Puun muokkaaminen

Editor-roolin tai sitä korkeamman roolin käyttäjät voivat lisätä henkilöitä ja yhdistää heitä suoraan esivanhempien puussa, jälkeläisten puussa, tiimalasikaaviossa ja sukulaisuussuhdekaaviossa. Lisätietoja on kohdassa [Sukupuun muokkaaminen](../tree-edit/).
