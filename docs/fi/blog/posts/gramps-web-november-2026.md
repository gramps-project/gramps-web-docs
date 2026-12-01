---
title: 'Marraskuu 2026: uudistunut ulkoasu, puutasi muokkaava tekoälyavustaja ja paljon muuta'
date: 2026-11-18
author: David Straub
description: Uudistunut ulkoasu, puusi sisältöä muokkaava tekoälyavustaja, helpompi muokkaus ja palvelin, joka tarvitsee kolmanneksen aiemmasta muistista.
---

Marraskuu toi yhden Gramps Webin historian suurimmista päivityksistä.
Sovelluksessa on **uudistunut ulkoasu**, uusi valikko ja hakukenttä, **tekoälyavustaja voi ehdottaa muutoksia** sukupuuhusi, ja monista päivittäisistä tehtävistä – tapahtumien muokkaamisesta, merkitsemisestä, suodattamisesta ja uudelleenjärjestämisestä – tuli helpompia.
Taustalla palvelimen Docker-levykuva on **alle puolet aiemmasta koostaan**, ja käyttämättömän palvelimen muistinkulutus on noin kolmanneksen aiemmasta.

Tässä kirjoituksessa käsitellään Gramps Webin neljää ominaisuusjulkaisua, versioita 26.11.0–26.11.3, sekä Gramps Web API:n versioita 3.25 ja 3.26.

## Uudistunut ulkoasu

![Henkilösivu, jonka laajennetussa päävalikossa näkyy puun nimi ja sovelluspalkin hakukentässä kirjoitettaessa hakutuloksia hakusanalle "Windsor"](/blog/gramps-web-november-2026/app-bar.png)

Päävalikko ja sovelluksen yläpalkki rakennettiin uudelleen, ja samalla koko sovelluksen tyyli uudistettiin.

- **Valikko** voidaan kutistaa kuvakkeista koostuvaksi sivupalkiksi, ja sen yläosassa näkyy puun nimi.
- **Sovelluspalkissa** näkyy nykyisen sivun otsikko.
- Sovelluspalkin **hakukenttä** näyttää tuloksia kirjoittamisen aikana, ja haun voi rajoittaa tiettyihin kohdetyyppeihin. Siirry siihen painamalla `s`.
- **Kello** avaa valikon, jossa näkyvät käynnissä olevat tehtävät ja uusimmat ilmoitukset – mukaan lukien ilmoitus, kun **muut käyttäjät muuttavat puuta**.
- Kojelaudassa on puun nimen ja tervetulokuvan sisältävä ylätunniste.

Jos sinulla on palautetta uudesta ulkoasusta, jaa se [tässä keskusteluketjussa](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## Tekoälyavustaja voi muokata puutasi

![Avustajan ehdottamien muutosten kortti, jossa luetellaan uudet tietueet korostettuine kenttineen ja Käytä-painike](/blog/gramps-web-november-2026/ai-proposal.png)

Tähän asti [tekoälyavustaja](../../../../../user-guide/chat/) pystyi vain vastaamaan kysymyksiin.
Nyt se voi myös ehdottaa muutoksia.
Jos löydät lähteestä henkilön, liitä siitä otettu **kuvakaappaus** keskusteluun ja pyydä avustajaa lisäämään henkilö ja lähdeviittaus.
Avustaja lukee kuvan, tarkistaa, mitä puussasi jo on, ja näyttää ehdottamansa muutokset vastauksensa alla olevana korttina, jossa luetellaan jokainen tietue, jonka se lisäisi, muokkaisi tai poistaisi.
Mitään ei tallenneta, ennen kuin napsautat **Käytä**, ja muutokset voi kumota kuten minkä tahansa muun muokkauksen.

Avustaja on myös kehittynyt kysymyksissä, jotka edellyttävät suodattamista, kuten ”millaisilla pareilla oli vähintään viisi lasta?”.

Sekä ehdotukset että kuvat on otettava palvelimen ylläpitäjän toimesta käyttöön. Katso lisätietoja alta kohdasta [Huomautuksia ylläpitäjille](#huomautuksia-ylläpitäjille).

## Nopeampi, pienempi ja parempi haku

Gramps Webin palvelinosaa kevennettiin huomattavasti:

- Docker-levykuvan latauskoko on noin **750 Mt** aiemman 1,95 Gt:n sijaan.
- Käyttämättömän palvelimen muistinkulutus oletusasetuksilla on noin **0,6 Gt** aiemman 1,8 Gt:n sijaan.
- Henkilö- ja tapahtuma**luettelot** ovat suurissa puissa noin 4–7 kertaa nopeampia, ja suodatus kestää minuuttien sijaan sekunteja.
- **Haku** rakennettiin kokonaan uudelleen. Se on nopeampi ja täsmällisempi – ”birth” ei enää vastaa jokaista henkilöä – ja löytää vakiotyypit niiden omalla nimelläsi käyttämällä kielelläsi, joten ”Taufe” löytää kasteet saksaksi.

Tämä tuli mahdolliseksi poistamalla semanttinen haku, joka toimi tekoälyavustajan ensimmäisen version perustana mutta tarvitsi paljon palvelimen resursseja.
Avustaja ei enää tarvitse sitä.

## Muokkaaminen on helpompaa

- Rivien ja gallerian mediatiedostojen **järjestystä voi muuttaa vetämällä ja pudottamalla** muokkaustilassa; kosketusnäytöillä käytetään pitkää painallusta.
- Uudistettu **päivämääräeditori** selittää kunkin päivämäärätyypin ja havaitsee virheelliset päivät ja kuukaudet.
- Muokkaa tehtävää, lähdettä, arkistoa tai mediaobjektia suoraan otsikossa napsauttamalla sen **otsikkoa**.
- **Tapahtuman** muokkaaminen henkilö- tai perhesivulta muokkaa nyt itse tapahtumaa sekä sen tyyppiä, päivämäärää, kuvausta ja paikkaa. Sinua pyydetään vahvistamaan, jos tapahtumalla on muita osallistujia.
- Tapahtumasivulla **osallistujia** voidaan lisätä ja poistaa sekä heille voidaan antaa eri rooli, ja heidän tapahtumaan liittyvällä linkillään voi olla omat lähdeviittaukset, huomautukset ja määritteet.

## Työskentely useiden kohteiden kanssa

- Luettelonäkymissä valitut kohteet voidaan **merkitä** ja **asettaa yksityisiksi tai julkisiksi** kerralla, ja **valitse kaikki** valitsee kaiken, mikä vastaa nykyisiä suodattimia.
- [Tunnisteet](../../../../../user-guide/tags/) näkyvät kaikissa taulukoissa ja hakutuloksissa.
- Luetteloissa on **enemmän suodattimia**, esimerkiksi henkilöille nimen mukaan tai lähteille tekijän mukaan, ja kehittyneet suodattimet voidaan tallentaa laitteellesi.
- [Tehtäväluetteloa](../../../../../user-guide/tasks/) voidaan suodattaa ja lajitella, ja jokaisella rivillä on tilavalikko.
- Linkit voidaan avata uudessa välilehdessä.

## Yksityisyys

Tapahtumat, nimet, määritteet, osoitteet ja tietueen muut osat näyttävät nyt **lukon**, kun ne ovat [yksityisiä](../../../../../user-guide/privacy/), ja niiden muokkausikkunoissa on yksityisyyden vaihtokytkin.
Täytetty lukko tarkoittaa, että itse kohde on yksityinen, ääriviivallinen lukko tarkoittaa, että vain siihen johtava linkki on yksityinen.
DNA-osumat ja Y-DNA-tiedot voidaan myös asettaa yksityisiksi.

## DNA

- [DNA-osumat](../../../../../user-guide/dna-matches/) näyttävät jaettuihin segmentteihin perustuvan **arvioidun sukulaisuussuhteen** sekä varoituksen, jos se ei vastaa puuhun tallennettua sukulaisuussuhdetta.
- [Kromosomiselaimessa](../../../../../user-guide/chromosome-browser/) osumat voidaan värittää yhteisten esivanhempien mukaan, päällekkäisiä segmenttejä ei enää piiloteta, ja näkymän voi ladata SVG-muodossa.
- [Y-DNA](../../../../../user-guide/y-dna/) -sukulinja sisältää puustasi dokumentoidun isälinjan, ja jokainen klaadi linkittyy YFull-puuhun.

## Tuominen ja vieminen

[Tuomisella](../../../../../administration/import/) on oma sivunsa, ja tyhjässä puussa näkyy siihen johtava **Aloita**-lohko.
Tuonnit näyttävät edistymisensä, varoittavat, jos puussa on jo henkilöitä, ja ilmoittavat, mitä ei voitu tuoda – raportin voi kopioida tai ladata ja jakaa foorumilla.
GEDCOM 7 -tuonnit ovat kattavampia, ja sisältävät nyt todistajat, adoptio- ja sijaisperhesuhteet, asuinpaikat ja ammatit.
Muista ohjelmista tuotujen mediatiedostojen vastaavuus tarkistetaan tiedostonimen perusteella, joten polku kuten `C:\Users\…\grandpa.jpg` löytää ZIP-arkistosta tiedoston `grandpa.jpg`.

[Vienneissä](../../../../../administration/export/) näkyy **Lataa**-painike, kun tiedosto on valmis.

## Ohjeet sovelluksessa

Näytöillä, joilla tarvitaan tietoa, jota käyttöliittymä ei voi tarjota, on nyt otsikon vieressä **ohjepainike**, joka avaa tämän dokumentaation vastaavan sivun omalla kielelläsi.
Dokumentaatioon on lisätty uudet sivut [hakuindeksistä](../../../../../administration/search-index/), [tarkistamisesta ja korjaamisesta](../../../../../administration/check-repair/) sekä [varmuuskopioista](../../../../../administration/backups/).

## Muita parannuksia

- Medianäkymä avaa median **lightboxissa**, videoille luodaan pikkukuvat, ja ääni- ja videotiedostot toistetaan lightboxissa, blogikirjoituksissa ja huomautuksissa.
- **Historiallinen kartta** seuraa vuosiliukusäädintä reaaliajassa, sen peittävyyttä voi muuttaa ja sen voi kohdistaa tarkemmin.
- **Aikajana** ja **kartta** sisältävät perhetapahtumia, kuten avioliittoja.
- **Sukulaisuussuhdekaavio** avaa perhe-esikatselun, eikä eron astetta enää rajoiteta kuuteen.
- Tapahtumat näyttävät paikan **historiallisen nimen** tapahtuman päivämääränä.
- **Viuhkakaavio** värittää henkilöt syntymäsukunimen perusteella, eikä sen muisti enää lopu monien sukupolvien kohdalla.
- Salasanan vaihtaminen **pitää sinut kirjautuneena** ja kirjaa sinut ulos kaikkialta muualta.
- Kun kirjaudut uudelleen sisään, näet tilillesi linkitetyt kirjautumistavat.

## Huomautuksia ylläpitäjille

**Tavallisessa Docker-asennuksessa mitään toimia ei tarvita.**
Kunkin puun hakuindeksi rakennetaan uudelleen taustalla, kun puu avataan ensimmäisen kerran, joten hakutulokset voivat olla hetken aikaa puutteellisia päivityksen jälkeen.

Sinun tarvitsee toimia vain näissä tapauksissa:

- **PostgreSQL on vanhempi kuin versio 12:** päivitä se, sillä uusi hakuindeksi tarvitsee PostgreSQL-version 12 tai uudemman.
- **Tekoälyavustajan Cohere-, Hugging Face- tai xAI-mallit:** vaihda toiseen palveluntarjoajaan. Hugging Face -malleja voi edelleen käyttää sen OpenAI-yhteensopivan päätepisteen kautta.
- **Mukautettu entrypoint:** suorita `python3 -m gramps_webapi --config <config> user migrate`.
- **pip-asennus:** vaaditaan `gramps-gedcom7`-versio 0.6.0 tai uudempi.

Uudet [tekoälyavustajan](../../../../../install_setup/chat/) asetukset:

- `LLM_ALLOW_WRITE_PROPOSALS` sallii avustajan ehdottaa muutoksia käyttäjille, joilla on muokkausoikeudet. Se lisää heille noin 3 300 merkkiä jokaiseen pyyntöön.
- `LLM_VISION` tulee asettaa, jos mallisi hyväksyy kuvia. Jokainen kuva lasketaan yhdeksi tekoälyn käyttöyksiköksi.

Asetukset `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` ja `VECTOR_EMBEDDING_API_KEY` ohitetaan, ja ne voidaan poistaa.
SQLitessä voit poistaa `search_index.db`-tiedoston ennen päivittämistä vapauttaaksesi levytilaa, sillä se rakennetaan joka tapauksessa uudelleen.

Kartta vaatii nyt WebGL2-tukea tarjoavan selaimen.

Gramps Webin 26.11.3-julkaisulevykuvat sisältävät Gramps Web API:n version 3.26, jota useat uudet ominaisuudet edellyttävät. Jos ajat sovellusta ja APIa erikseen, päivitä molemmat.

## Kiitokset

Näihin julkaisuihin sisältyy reilusti yli 100 pull requestia.
Suuri kiitos kaikille koodiin osallistuneille, erityisesti ensimmäistä kertaa osallistuneille:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (ensimmäinen osallistuminen),
[@igordutra](https://github.com/igordutra) (ensimmäinen osallistuminen),
[@jayhemnani9910](https://github.com/jayhemnani9910) (ensimmäinen osallistuminen),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (ensimmäinen osallistuminen),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (ensimmäinen osallistuminen),
[@pcc0x](https://github.com/pcc0x) (ensimmäinen osallistuminen),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) ja
[@thobgg](https://github.com/thobgg) (ensimmäinen osallistuminen),
sekä kaikille [Weblaten](https://hosted.weblate.org/projects/gramps-project/) kääntäjille, jotka pitävät Gramps Webin saatavilla niin monilla kielillä.

## Kaikki muutokset

Täydellinen luettelo muutoksista ja linkit jokaiseen pull requestiin löytyvät GitHubin julkaisutiedoista:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)


Translated document in Finnish:
