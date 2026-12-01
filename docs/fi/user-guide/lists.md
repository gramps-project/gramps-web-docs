---
title: Luettelot
description: Kuinka lajitella, suodattaa, poistaa, merkitä ja yhdistää objekteja Gramps Webin luettelonäkymissä, mukaan lukien edistyneet ja tallennetut suodattimet.
---

Jokaisella objektityypillä Gramps Webissä on luettelonäkymä: henkilöt, perheet, tapahtumat, paikat, lähteet, viitteet, arkistot, muistiinpanot ja media. Ne kaikki toimivat samalla tavalla ja käyttävät samoja työkaluja lajitteluun, suodatukseen ja useiden objektien muokkaamiseen kerralla.

## Lajittelu ja sivutus

Napsauta sarakeotsikkoa lajitellaksesi kyseisen sarakkeen mukaan; napsauta sitä uudelleen kääntääksesi järjestyksen. Lajittelu tehdään palvelimella, joten se koskee koko luetteloa, ei vain tarkastelemaasi sivua.

Pitkät luettelot jaetaan sivuihin. Siirry sivujen välillä alareunan sivutuspainikkeilla.

Kapeilla näytöillä taulukko vaihtuu automaattisesti tiiviiseen asetteluun, joten luettelonäkymät pysyvät käyttökelpoisina puhelimella.

## Sarakkeiden valitseminen

Napsauta luettelon yläpuolella olevan työkalupalkin oikeassa reunassa olevaa hammasrataskuvaketta avataksesi **Sarakkeet**-valintaikkunan. Valitse sarake tai poista sen valinta näyttääksesi tai piilottaaksesi sen. **Palauta** palauttaa kyseisen luettelon oletusvalinnan.

Vähintään yhden sarakkeen on oltava näkyvissä, joten viimeisen jäljellä olevan sarakkeen valintaa ei voi poistaa.

Oletussarakkeiden lisäksi jokainen luettelo tarjoaa **Tunnisteet**-sarakkeen sekä yksityisiä tietueita tarkasteleville käyttäjille **Yksityisyys**-sarakkeen, jossa näkyy lukko jokaisen yksityisen objektin kohdalla. Jos olet aiemmin muuttanut luettelon sarakevalintaa, uusia sarakkeita, kuten **Tunnisteet**, ei lisätä automaattisesti; valitse ne valintaikkunassa.

Sarakevalintasi muistetaan objektityypin ja sukupuun mukaan. Se tallennetaan selaimeesi, joten se ei näy muille käyttäjille – mutta se ei myöskään siirry toiseen selaimeen tai laitteeseen.

## Suodattaminen

Napsauta **suodatin**-painiketta avataksesi suodatinpaneelin. Se tarjoaa kolme tapaa suodattaa, ja niitä voi yhdistää:

- **Valmiit suodattimet** kokoon taitettavissa osioissa, jotka riippuvat objektityypistä. Voit esimerkiksi suodattaa henkilöitä nimen, syntymävuoden, kuolinvuoden, erilaisten henkilön ominaisuuksien, yhteyksien määrän, tunnisteiden sekä sen perusteella, onko objekti yksityinen vai julkinen. Perheitä voi suodattaa isän, äidin tai lapsen nimen perusteella, lähteitä tekijän perusteella sekä paikkoja ja arkistoja niiden tyypin perusteella.
- **Edistynyt suodatin** – ehtojen rakennustyökalu suodattimille, joita valmiit suodattimet eivät pysty ilmaisemaan; sitä kuvataan [alla](#advanced-filter).
- **GOQL** – tekstikenttä [Gramps Object Query Language](../goql/)-kielen lausekkeelle syntaksin korostuksella. Kirjoita lauseke ja paina Enter-näppäintä tai napsauta **Käytä**. Jos lauseke ei kelpaa, kenttä merkitään virheelliseksi. Lauseke otetaan käyttöön muiden suodattimien lisäksi.

Aktiiviset suodattimet näytetään tunnisteina työkalupalkin alapuolella olevalla rivillä. Poista yksittäinen suodatin napsauttamalla tunnisteen tyhjennyspainiketta tai poista kaikki kerralla valitsemalla **Tyhjennä kaikki suodattimet**.

### Edistynyt suodatin

Napsauta suodatinpaneelin alareunassa **Edistynyt suodatin** avataksesi ehtojen rakennustyökalun. Sen ehdot ovat Gramps Desktopista tuttuja suodatussääntöjä, kuten ”Henkilöt, joilla on &lt;nimi&gt;” tai ”Henkilön &lt;henkilö&gt; esivanhemmat”.

- Napsauta **Lisää ehto** valitaksesi säännön. Säännöt on ryhmitelty luokkiin, ja niitä voi hakea nimen tai kuvauksen perusteella.
- Täytä säännön parametrit. Jokaisella parametrilla on vastaava syötekenttä, kuten päivämääräkenttä, tunnistevalitsin tai henkilö- tai paikkakohteen valitsin.
- Valitse, miten ryhmän ehdot yhdistetään: **Kaikki ehdot**, **Mikä tahansa ehto** tai – niiden vieressä olevan valikon kautta – **Täsmälleen yksi ehto**.
- Napsauta **Lisää ryhmä** lisätäksesi ehtoryhmän toisen ryhmän sisälle ja määrittääksesi sille oman yhdistämistapansa.
- Valitse ehdosta tai ryhmästä **Ei** kääntääksesi sen päinvastaiseksi.

Napsauta **Käytä** suodattaaksesi luettelon.

Valmiit suodattimet ja GOQL-lauseke, jotka ovat aktiivisia rakennustyökalun avatessasi, näkyvät siinä ehtoina. GOQL-lausekkeen voi myös lisätä omaksi ehdokseen, esimerkiksi useiden lausekkeiden yhdistämiseksi **Mikä tahansa ehto** -valinnalla. Jos luomasi suodatin voidaan ilmaista valmiilla suodattimilla, se näytetään niiden yhteydessä käyttöönoton jälkeen. Muussa tapauksessa se näytetään yhtenä **Edistynyt suodatin** -tunnisteena, ja suodatinpaneelissa on **Muokkaa**-painike rakennustyökalun avaamiseksi uudelleen.

:::note
Gramps Desktopissa tallennettuihin mukautettuihin suodattimiin viittaavat säännöt eivät ole käytettävissä rakennustyökalussa. Säännöt näytetään omalla kielelläsi Gramps Web API:n versiolla 3.24 tai uudemmalla.
:::

#### Tallennetut suodattimet

Jos haluat käyttää luomaasi suodatinta uudelleen, napsauta ehtojen rakennustyökalussa **Tallenna** ja anna sille nimi. Tallentaminen olemassa olevalla nimellä korvaa kyseisen suodattimen. Rakennustyökalun **Tallennetut suodattimet** sisältää nykyisen objektityypin tallennetut suodattimet; kun valitset yhden, se ladataan rakennustyökaluun, jossa voit muuttaa sitä ennen **Käytä**-painikkeen napsauttamista.

Tallennetut suodattimet tallennetaan selaimeesi sukupuun ja objektityypin mukaan, joten ne eivät ole muiden käyttäjien käytettävissä eivätkä käytettävissä muilla laitteillasi.

Tallennettu suodatin voi lakata toimimasta, kun sukupuu muuttuu, esimerkiksi jos se viittaa henkilöön, joka on sittemmin poistettu (kohteen valitsimessa näkyy tällöin ”Ei löydy”). Tällaista suodatinta ei voi käyttää tai tallentaa, ennen kuin ehto on korjattu.

## Objektien valitseminen ja niiden käsitteleminen kerralla

Muokkausoikeudet omaavat käyttäjät näkevät suodatinpainikkeen vieressä **Valitse**-painikkeen. Napsauta sitä siirtyäksesi valintatilaan, jossa jokaiselle riville lisätään valintaruutu.

Valitse haluamasi objektit, jolloin näkyviin tulee työkalupalkki, joka näyttää valittujen objektien määrän sekä **Toiminto**-pudotusvalikon ja **Käytä**-painikkeen.

Taulukon otsikkorivin valintaruutu valitsee kaikki nykyisen sivun objektit. Jos nykyisiä suodattimia vastaavia objekteja on enemmän, työkalupalkissa on sen jälkeen vaihtoehto **Valitse kaikki (N)**, joka valitsee kaikki N vastaavaa objektia kaikilta sivuilta. Rivin valinnan poistaminen, sivun tai suodattimien vaihtaminen tai valintatilasta poistuminen lopettaa tämän valinnan.

### Poistaminen

Valitse vähintään yksi objekti, valitse **Poista** ja napsauta **Käytä**. Vahvistusikkuna pyytää vahvistamaan toiminnon ja varoittaa, ettei toimintoa voi kumota.

Yli kymmenen objektin poistaminen suoritetaan taustatehtävänä. Sen edistyminen näkyy **Käytä**-painikkeen vieressä ja [Ilmoitukset](../notifications/)-osiossa, ja luettelo ladataan uudelleen, kun tehtävä on valmis.

:::tip
Poistot tallennetaan [muutoshistoriaan](../revisions/) muiden muutosten tavoin, joten vahingossa tehdyn joukkopoiston voi peruuttaa kumoamalla vastaavan tapahtuman.
:::

### Tunnisteet ja yksityisyys

Toiminnot **Lisää tunniste**, **Poista tunniste** ja **Yksityisyys** muuttavat kaikkia valittuja objekteja kerralla (edellyttää Gramps Web API:n versiota 3.26 tai uudempaa):

- **Lisää tunniste** lisää olemassa olevan tunnisteen tai uuden tunnisteen, jonka luot valintaikkunassa.
- **Poista tunniste** poistaa tunnisteen valituista objekteista, joissa se on käytössä.
- **Yksityisyys** merkitsee valitut objektit yksityisiksi tai julkisiksi. Tämä muuttaa vain itse objekteja, ei niiden osia tai tietueita, joihin ne linkittyvät – katso [Yksityiset tietueet](../privacy/).

Kuten poistaminen, myös yli kymmenen objektin muokkaaminen suoritetaan taustatehtävänä. Muutokset tallennetaan [muutoshistoriaan](../revisions/) yhtenä tapahtumana, joten ne voi kumota yhdessä.

### Yhdistäminen

Valitse **täsmälleen kaksi** objektia, valitse **Yhdistä** ja napsauta **Käytä**. Valintaikkuna kysyy, kummasta objektista yhdistetyn objektin ensisijaiset tiedot otetaan; napsauta sitä, jonka haluat säilyttää ensisijaisena. Toisen objektin tiedot yhdistetään siihen ja viittaukset päivitetään.

Yhdistäminen on käytettävissä henkilöille, perheille, tapahtumille, paikoille, lähteille ja viitteille. Se ei ole käytettävissä arkistoille, muistiinpanoille eikä mediaobjekteille.

Medianäkymässä valinta toimii sekä galleria- että luettelonäkymässä: valintatilassa ruudun tai rivin napsauttaminen vaihtaa sen valinnan tilaa. Mediaobjekteja ei voi yhdistää.

Jos valitset toiminnon ilman kelvollista valintaa – esimerkiksi yhdistämisen, kun valittuna on vain yksi objekti – valintaikkuna kertoo, mitä vaaditaan.
