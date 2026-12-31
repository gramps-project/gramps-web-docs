---
title: Miten Gramps järjestää tiedot
description: Miten Gramps ja Gramps Web järjestävät sukupuun toisiinsa linkitettyinä henkilöinä, perheinä, tapahtumina, paikkoina ja lähteinä sekä miten päivämäärät syötetään.
---

Gramps Web tallentaa sukupuun erillisinä objekteina – henkilöinä, perheinä, tapahtumina, paikkoina, lähteinä ja niin edelleen – ei kaaviona. Objektit on linkitetty toisiinsa. Kun tiedät, miten nämä objektit liittyvät toisiinsa, tietojen syöttäminen muuttuu ennakoitavaksi: kaiken, mihin haluat linkittää jotakin, on oltava olemassa ensin.

Gramps Web käyttää samaa tietomallia kuin Gramps Desktop, joten kaikki tämän sivun tiedot koskevat molempia.

## Rakennuspalikat

| Objekti | Mitä se edustaa | Esimerkkejä |
|---|---|---|
| Henkilö | Yksittäinen henkilö | Sinä, isoäitisi |
| Perhe | Pari, heidän lapsensa tai molemmat | Vanhempasi ja heidän lapsensa |
| Tapahtuma | Jotakin, mitä tapahtui, sekä päivämäärä ja paikka | Syntymä, avioliitto, väestönlaskenta, maastamuutto |
| Paikka | Maantieteellinen sijainti | Kylä, seurakunta, maa |
| Lähde | Asiakirja tai tietokokoelma | Rippikirja, väestönlaskenta, kirja |
| Viite | Tietty viittaus lähteen sisällä | Rippikirjan sivu 12, merkintä 3 |
| Säilytyspaikka | Missä lähdettä säilytetään | Arkisto, kirjasto, verkkosivusto |
| Muistiinpano | Vapaamuotoinen teksti | Litterointi, tutkimushuomiot |
| Mediaobjekti | Tiedosto | Valokuva, skannattu todistus |

Jokaisella objektityypillä on oma luettelonsa Gramps Webissä, katso [Luettelot](../lists/).

## Henkilöt ja perheet

Vanhempia ja lapsia ei linkitetä toisiinsa suoraan, vaan **perheen** kautta. Perheellä voi olla enintään kaksi puolisoa ja kuinka monta lasta tahansa:

- Vanhempasi ja sinä olette linkitettyinä sen perheen kautta, jossa olet lapsena.
- Sisaruksesi ovat saman perheen muita lapsia.
- Sinä ja puolisosi muodostatte toisen perheen, jossa olette puolisoita yhdessä lastenne kanssa.

Henkilö voi olla lapsena yhdessä perheessä ja puolisona useissa perheissä. Jokaisella lapsella on suhde kumpaankin vanhempaan, kuten biologinen lapsi, adoptiolapsi tai puolison lapsi, ja jokaisella perheellä on suhteen tyyppi, kuten avioliitto tai siviililiitto.

Siksi henkilön "vanhempien lisääminen" tarkoittaa henkilön lisäämistä lapseksi perheeseen – tämän [sukupuukaavio](../tree-edit/) tekee puolestasi yhdellä kertaa.

## Tapahtumat

Syntymä, kuolema tai avioliitto ei ole henkilön kenttä, vaan oma **tapahtumansa**, jolla on tyyppi, päivämäärä, paikka ja kuvaus. Henkilöt linkitetään tapahtumaan **roolin** avulla: syntymän kohteena olevan henkilön rooli on "Ensisijainen", kun taas joku toinen henkilö voidaan linkittää samaan tapahtumaan todistajana.

Pariskuntaa koskevat tapahtumat, kuten avioliitto, kuuluvat perheelle eivätkä kummallekaan puolisolle. Tapahtuma voi olla myös usean henkilön yhteinen – esimerkiksi koko talouden luetteloiva väestönlaskentamerkintä – sen sijaan, että se syötettäisiin kerran henkilöä kohden.

Tämä vaikuttaa muokkaamiseen. Tapahtuma itsessään – sen tyyppi, päivämäärä, paikka ja kuvaus – on sama kaikille siihen linkitetyille, joten jaetun tapahtuman muokkaaminen yhden henkilön sivulta muuttaa sitä kaikkien osalta. Muokkausikkuna näyttää siksi ensin muut osallistujat, ja kentät muuttuvat muokattaviksi vasta, kun valitset **Muokkaa kaikkien osalta**. Se, mikä kuuluu yhden henkilön linkkiin tapahtumaan – rooli sekä vain tähän henkilöön liittyvät viitteet, muistiinpanot ja attribuutit – muokataan tapahtuman sivulla, muokkaustilan **Osallistujat**-välilehdellä. Siellä voit myös lisätä ja poistaa osallistujia. Esimerkiksi kummivanhemman rooli ja muistiinpano "allekirjoitti puumerkillä" kuuluvat kummivanhemman linkkiin kasteeseen, eivät kasteeseen itseensä.

Sama koskee tietueen muitakin osia. Nimillä, attribuuteilla, osoitteilla, assosiaatioilla, lapsen ja perheen välisellä linkillä sekä mediaobjektiin johtavalla linkillä voi olla omat viitteensä ja muistiinpanonsa – esimerkiksi viite nimelle, joka löytyy vain yhdestä lähteestä. Lisää ne rivin muokkausikkunassa; mediaobjektin linkin tapauksessa napsauta galleriassa sen ruudun kynäkuvaketta.

## Jaetut objektit: paikat ja lähteet

Paikat, lähteet, viitteet, säilytyspaikat, muistiinpanot ja mediaobjektit ovat olemassa itsenäisesti, ja kuinka monta muuta objektia tahansa voi viitata samaan objektiin. Tällä on muutamia seurauksia:

- **Luo kerran, valitse monta kertaa.** Kylä, jossa kymmenen esivanhempaasi syntyi, on yksi paikka, joka valitaan kymmenessä syntymätapahtumassa. Jos korjaat sen nimen tai koordinaatit, korjaus koskee kaikkia esiintymiä.
- **Luo objekti ennen sen valitsemista.** Gramps Webin lomakkeissa valitaan jo olemassa olevia paikkoja ja lähteitä. Luo uusi paikka tai lähde ensin yläpalkin **+** (Lisää) -painikkeella.
- **Paikat ovat hierarkkisia.** Paikka voi sisältyä suurempaan paikkaan – kylä lääniin, lääni maahan – joten sinun ei tarvitse toistaa koko hierarkiaa jokaiselle kylälle.
- **Lähteet ja viitteet ovat erillisiä.** Lähde on koko rippikirja; viite on tietty tosiseikkaa tukeva merkintä, johon liittyvät sivu, päivämäärä ja luottamuksesi siihen. Monet viitteet voivat osoittaa samaan lähteeseen.

Jos olet vahingossa luonut saman paikan tai lähteen kahdesti, voit [yhdistää kaksoiskappaleet](../lists/#merge).

## Objektin sivun muokkaaminen

Kun olet lähteen, säilytyspaikan tai mediaobjektin sivulla, voit muuttaa sen nimeä (mediaobjektin tapauksessa kuvausta) napsauttamalla otsikkoa muokkaustilassa. Tallenna painamalla Enter-näppäintä, napsauttamalla ✓-kuvaketta tai napsauttamalla muualla; peruuta painamalla Escape-näppäintä tai napsauttamalla ✕-kuvaketta.

Useimmat objektin sivulla olevat luettelot säilyttävät antamasi järjestyksen, esimerkiksi tapahtumat, nimet, attribuutit, osoitteet, viitteet tai perheen lapset. Valitse muokkaustilassa rivi ja siirrä sitä ylös- tai alaspäin painikkeilla tai vedä se uuteen paikkaansa: hiirellä paina riviä ja siirrä sitä; kosketusnäytöllä paina riviä ja pidä sitä painettuna, kunnes se nousee siirrettäväksi. Peruuta vetäminen painamalla Escape-näppäintä. Galleriassa olevat mediat voi järjestää uudelleen samalla tavalla, katso [Profiilikuvat](../media/#profile-pictures).

## Kotihenkilö

Kotihenkilö on henkilö, josta sukupuukaaviot alkavat, ja raporttien oletusarvoinen lähtöhenkilö. Katso [Ensimmäinen kirjautuminen](../first-login/) ohjeet sen asettamiseen.

:::note[Poikkeaa Gramps Desktopista]
Gramps Desktopissa kotihenkilö tallennetaan sukupuutietokantaan, joten se on sama kaikille kyseisen tietokannan avaaville. Gramps Web ei käytä sitä. Sen sijaan kotihenkilö tallennetaan selaimeesi erikseen jokaista puuta varten: sitä ei jaeta muiden käyttäjien kanssa, eikä se seuraa sinua toiseen selaimeen tai laitteeseen. Kun olet tuonut puun Gramps Desktopista tai käytät Gramps Webiä toisella laitteella, sinun on asetettava se uudelleen.
:::

## Suositeltu järjestys

Kun syötät uuden perheen käsin, tämä järjestys estää sinua siirtymästä edestakaisin lomakkeiden välillä:

1. **Paikat ja lähteet.** Luo tarvitsemasi paikat ja, jos tallennat lähteitä, lähde, jota käytät.
2. **Henkilöt.** Lisää henkilöt sekä heidän syntymä- ja kuolinaikansa ja -paikkansa. Tämä on nopeinta perhepuukaavion muokkaustilassa, joka luo perheet puolestasi – katso [Aloita uusi puu](../start-tree/) ja [Sukupuun muokkaaminen](../tree-edit/).
3. **Muut tapahtumat.** Avaa perhe (esimerkiksi henkilön Suhteet-välilehdeltä) lisätäksesi avioliiton ja avaa henkilön sivu lisätäksesi muita tapahtumia.
4. **Viitteet.** Lisää lähdettä tukevan henkilön, tapahtuman tai muun objektin Lähdeviitteet-välilehdellä uusi viite, valitse lähde ja syötä sivu.
5. **Muistiinpanot ja media.** Liitä litterointeja, valokuvia ja skannauksia – katso [Mediatiedostojen lisääminen](../media/).

## Päivämäärien syöttäminen

Päivämäärä syötetään erillisinä vuosi-, kuukausi- ja päiväyksen kenttinä, jotka voidaan täyttää myös päivämääränvalitsimella. Jätä tuntemattomat osat pois: pelkkä vuosi on kelvollinen päivämäärä.
Sen sijaan että arvaat tarkan päivän, kuvaa sitä, minkä oikeasti tiedät, valitsemalla päivämäärän tyyppi kenttien yläpuolella olevilla painikkeilla. Painikkeiden alla oleva vihje selittää valitun tyypin:

| Mitä tiedät | Tyyppi | Esimerkki |
|---|---|---|
| Tarkan päivämäärän tai sen osan | Tavallinen | 12. maaliskuuta 1850 tai pelkkä 1850 |
| Likimääräisen päivämäärän | Noin | noin 1850 |
| Rajan | Ennen, jälkeen | ennen vuotta 1900 |
| Päivämäärä sijoittuu jollekin ajanjaksolle | Väli | vuosien 1850 ja 1855 välillä (kentät "Aikaisin" ja "Myöhäisin") |
| Jokin kesti tietyn ajanjakson | Jakso | vuodesta 1850 vuoteen 1855 |

Jaksossa kumpi tahansa kahdesta päivämäärästä ("Alkaen" ja "Päättyen") voidaan jättää tyhjäksi, joten "vuodesta 1850" tai "vuoteen 1855" on vain yhden päivämäärän sisältävä jakso.

**Laatu-** ja **Kalenteri**-kentät ovat **Lisää vaihtoehtoja** -kohdassa, joka avautuu automaattisesti, kun päivämäärässä käytetään jompaakumpaa niistä. Laatu kertoo, miten päädyit päivämäärään: "Arvioitu" on valistunut arvaus ja "Laskettu" on muista tiedoista johdettu päivämäärä, kuten kuoliniän perusteella laskettu syntymävuosi.

:::caution[Noin- ja arvioidut päivämäärät kattavat 50 vuotta kumpaankin suuntaan]
Kun Gramps vertaa päivämääriä, se käsittelee "noin"-tyyppisen päivämäärän – ja minkä tahansa päivämäärän, jonka laatu on "Arvioitu" – ajanjaksona, joka ulottuu 50 vuotta ennen annettua päivämäärää ja 50 vuotta sen jälkeen. Jos esimerkiksi suodatat Henkilöt-luetteloa vuosina 1840–1860 syntyneiden mukaan, tuloksiin tulee myös henkilö, joka syntyi "noin 1880", koska päivämäärän tulkitaan kattavan vuodet 1830–1930. Samalla tavalla "ennen" ja "jälkeen" ulottuvat enintään 50 vuoden päähän päivämäärästä.

Tämä voi johtaa yllättäviin tuloksiin, joten käytä "noin"- ja "Arvioitu"-arvoja vain, kun et pysty rajaamaan päivämäärää tarkemmin. Jos tiedät lyhyemmän ajanjakson, Väli, kuten "vuosien 1878 ja 1882 välillä", on täsmällisempi.
:::

Kalenterin avulla voit syöttää päivämäärän alkuperäisessä tietueessa käytetyllä kalenterilla, kuten juliaanisella kalenterilla, sen sijaan että muuntaisit sen itse.
