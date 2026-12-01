---
title: DNA-osumien käsitteleminen
description: Autosomaalisten DNA-osumatietojen syöttäminen, tarkasteleminen ja muokkaaminen Gramps Webissä sekä suhdearvioiden tarkistaminen sukupuuta vasten.
---

DNA-osumat ovat kahden henkilön välillä yhteneviä DNA-segmenttejä, jotka tunnistetaan markkereiden eli SNP:iden (lyhenne sanoista single nucleotide polymorphisms, lausutaan &ldquo;snips&rdquo;) perusteella.

Näiden tietojen hankkimiseksi sinulla täytyy olla käytettävissäsi DNA-testi, joka on ladattu osumatietokantaan, jossa DNA-segmenttien osumatietoja voi tarkastella (esim. MyHeritage, Gedmatch, FamilytreeDNA). Gramps Web ei suorita osumien etsimistä itse, sillä sillä on käytettävissään vain lataamasi tiedot.

## DNA-osumatietojen syöttäminen

DNA-osumatietojen syöttämiseen tarvitset [muokkausoikeudet](../../install_setup/users/), koska tiedot tallennetaan muistiinpanona Gramps-tietokantaan. Päävalikosta avattava DNA-näkymä tarjoaa kätevän tavan syöttää nämä tiedot oikeassa muodossa.

Voit syöttää uuden osuman napsauttamalla oikeassa alakulmassa olevaa +-painiketta. Valitse avautuvassa valintaikkunassa kaksi henkilöä. Huomaa, että &ldquo;First person&rdquo;- ja &ldquo;Second person&rdquo; -henkilöitä käsitellään eri tavalla: osuma tallennetaan ensimmäisestä henkilöstä toiseen henkilönä osoittavana assosiaationa. Vain ensimmäinen henkilö voidaan valita DNA-osumanäkymää ja kromosomiselainta varten. Tyypillisesti ensimmäinen henkilö on se, jonka DNA-testi on käytettävissäsi, ja toinen henkilö on kaukaisempi sukulainen.

Jos toinen henkilö ei ole tietokannassa, sinun täytyy luoda hänet ensin käyttöliittymän oikeassa yläkulmassa olevan &ldquo;Create person&rdquo; -painikkeen avulla. Kun olet luonut henkilön, voit palata DNA-osumanäkymään ja valita juuri luodun henkilön.

Liitä seuraavaksi raakatiedot tekstikenttään. Tietojen pitäisi olla pilkulla tai sarkaimella eroteltu osumataulukko, joka sisältää tyypillisesti kromosomin numeron, osuman alku- ja loppusijainnin, osuman SNP:iden määrän sekä osuman pituuden sentimorganeina (cM). Voit myös vetää ja pudottaa osumatiedoston tekstikenttään.

Tällaisen taulukon vähimmäisesimerkki on:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Jos muoto on kelvollinen, tekstikentän alapuolella näytetään esikatselu taulukkona. 

Tallenna osuma lopuksi tietokantaan napsauttamalla &ldquo;Save&rdquo;-painiketta.

## DNA-osumatietojen tarkasteleminen

DNA-osumanäkymässä on avattava valikko, jonka avulla voit valita jokaisen tietokannassa olevan henkilön, jolla on liitetty DNA-osuma. Kun henkilö on valittu, hänen osumansa luetellaan taulukossa: osuman nimi, hänen suhteensa valittuun henkilöön, jaetun DNA:n kokonaispituus sentimorganeina (cM), jaettujen segmenttien määrä sekä näistä segmenteistä pisimmän pituus.

Osumissa, jotka on jo sijoitettu sukupuuhun, suhdesarakkeessa näytetään sukupuuhun tallennettu suhde (määritetään automaattisesti Gramps-tietokannasta). Jos osumalla ei ole sukupuussa sukulaisuussuhdetta valittuun henkilöön, siinä näytetään jaetun DNA:n perusteella arvioitu suhde, jonka merkkinä on "≈".

Napsauttamalla osumaa avaat sen sivun, jossa on yhteenveto jaetusta DNA:sta, [suhdearvio](#relationship-estimate), kaavio sukupuussa olevasta suhteesta sekä segmenttiluettelo. Jokaisesta segmentistä näytetään, onko se isän- vai äidinpuoleinen. Puolen voi joko syöttää manuaalisesti (antamalla `P` isänpuoleiselle tai `M` äidinpuoleiselle puolelle raakadatan `Side`-nimiseen sarakkeeseen) tai määrittää automaattisesti viimeisimmän yhteisen esivanhemman perusteella. Segmenttien vieressä oleva latauspainike tallentaa ne CSV-tiedostona muodossa, jonka osumavalintaikkuna hyväksyy.

## Suhdearvio

Jaettu DNA ei todista tiettyä sukulaisuussuhdetta: kahden sukulaisen jakaman DNA:n määrä vaihtelee paljon, ja eri suhteet menevät päällekkäin. Gramps Web näyttää siksi mahdollisten suhteiden vaihteluvälin todennäköisyyksineen, jotka lasketaan jaettujen segmenttien lukumäärän ja pituuksien perusteella (edellyttää Gramps Web API:n versiota 3.26 tai uudempaa).

Suhteet ryhmitellään niiden *asteen* perusteella:

- **Vanhempi tai lapsi** ja **Täyssisarus** näytetään omina ryhminään.
- **2. asteen sukulainen** sisältää puolisisarukset, isovanhemmat ja lapsenlapset sekä tädit, sedät, enot, sisarusten tyttäret ja sisarusten pojat.
- **3. asteen sukulainen** sisältää serkut, isoisovanhemmat ja isoisoisovanhemmat, isotädit ja -sedät sekä puolitädit ja -sedät.
- Jokainen seuraava aste tarkoittaa suurin piirtein yhtä sukupolvea suurempaa etäisyyttä; esimerkiksi serkun lapsi tai vanhemman serkku on 4. astetta ja pikkuserkku on 5. astetta. Asteet 9 ja sitä suuremmat ryhmitellään muodossa "9+".

Saman asteen suhteissa jaetun DNA:n määrä on keskimäärin suunnilleen sama, joten pelkkä DNA ei voi erottaa niitä toisistaan. Käytä henkilöiden ikiä valitaksesi niiden välillä – 30-vuotias 60-vuotiaan 2. asteen sukulainen on todennäköisemmin sisaruksen lapsi kuin isovanhempi.

Arvio on luotettavin läheisten sukulaisten kohdalla. Kaukaisissa suhteissa osumat jakavat vain muutaman segmentin, ja todennäköisyydet jakautuvat usean asteen kesken.

### Sukupuun tarkistaminen DNA:ta vasten

Jos osuma on sijoitettu sukupuuhun, Gramps Web tarkistaa, vastaako jaettu DNA siihen tallennettua suhdetta. Jos DNA on kyseisen suhteen kannalta hyvin epätodennäköinen, osumataulukossa näytetään varoituskuvake ja osumasivulla varoitus. Sulkeissa oleva luku, esimerkiksi "1 : 500", vertaa DNA:n todennäköisyyttä tallennetussa suhteessa sen todennäköisyyteen todennäköisimmässä suhteessa.

Varoitus on syy tarkastella asiaa lähemmin, ei todiste virheestä. Yleisiä syitä ovat:

- sukupuussa oleva virhe, kuten väärä vanhempi,
- väärin määritetty vanhemmuus, esimerkiksi tuntematon adoptio tai eri biologinen isä,
- puutteelliset osumatiedot, esimerkiksi jos testauspalvelusta kopioitiin vain tietyn korkean raja-arvon ylittävät segmentit,
- useamman kuin yhden sukulinjan kautta muodostuvat suhteet, esimerkiksi henkilöt, jotka ovat sukua sekä äitinsä että isänsä kautta ("pedigree collapse") ja jakavat siksi odotettua enemmän DNA:ta.

Suhteita, jotka eivät perustu syntyperään, kuten adoption kautta muodostuneita suhteita, ei tarkisteta.

## Osuman muokkaaminen

Voit muokata osumaa avaamalla sen sivun ja napsauttamalla muokkauspainiketta tai painamalla `e`. Huomaa, että voit muuttaa raakatietoja, mutta et osumaan liitettyjä henkilöitä – jos haluat vaihtaa henkilöt, sinun täytyy poistaa osuma ja luoda uusi.

## Yksityiset osumat

Osuman lisäämiseen ja muokkaamiseen tarkoitetuissa valintaikkunoissa on **Private**-kytkin. Yksityinen osuma segmentteineen piilotetaan käyttäjiltä, jotka eivät voi tarkastella yksityisiä tietueita. Yksityiset osumat merkitään kaikille muille lukkokuvakkeella. Lisätietoja yksityisyydestä on kohdassa [Yksityiset tietueet](../privacy/).

## Osumatietojen käsitteleminen Gramps Desktopissa

DNA-osumatiedot tallennetaan muistiinpanona Gramps-tietokantaan. Muoto on yhteensopiva Gramps Desktopille saatavilla olevan
[DNA Segment Map Addon -lisäosan](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet)
kanssa. Sen wikisivulla on lisätietoja tietojen hankkimisesta, tulkitsemisesta ja syöttämisestä Grampsiin.

:::note
Gramps Web API v2.8.0:n myötä tehtiin muutoksia, jotka mahdollistavat laajemman valikoiman raakoja DNA-osumatietoja, joita Gramps Desktopin lisäosa ei vielä tue. Gramps Desktopin lisäosa päivitetään tulevaisuudessa tukemaan samoja muotoja.
:::
