---
title: Miten Gramps järjestää tiedot
description: Miten Gramps ja Gramps Web järjestävät sukupuun linkitettyinä henkilöinä, perheinä, tapahtumina, paikkoina ja lähteinä sekä miten päivämäärät syötetään.
---

Gramps Web tallentaa sukupuun kaavion sijaan erillisinä toisiinsa linkitettyinä kohteina – henkilöinä, perheinä, tapahtumina, paikkoina, lähteinä ja niin edelleen. Kun tiedät, miten nämä kohteet liittyvät toisiinsa, tietojen syöttäminen on ennakoitavaa: kaiken, mihin haluat luoda linkin, on oltava olemassa ensin.

Gramps Web käyttää samaa tietomallia kuin Gramps Desktop, joten kaikki tällä sivulla koskee molempia.

## Rakennuspalikat

| Kohde | Mitä se edustaa | Esimerkkejä |
|---|---|---|
| Henkilö | Yksittäinen henkilö | Sinä, isoäitisi |
| Perhe | Pari, heidän lapsensa tai molemmat | Vanhempasi ja heidän lapsensa |
| Tapahtuma | Jotakin, mikä tapahtui, sekä päivämäärä ja paikka | Syntymä, avioliitto, väestönlaskenta, muutto |
| Paikka | Maantieteellinen sijainti | Kylä, seurakunta, maa |
| Lähde | Asiakirja tai tietokokoelma | Rippikirja, väestönlaskenta, kirja |
| Viite | Tietty viittaus lähteen sisällä | Rippikirjan sivu 12, merkintä 3 |
| Säilytyspaikka | Missä lähdettä säilytetään | Arkisto, kirjasto, verkkosivusto |
| Muistiinpano | Vapaamuotoinen teksti | Puhtaaksikirjoitus, tutkimushuomiot |
| Mediaobjekti | Tiedosto | Valokuva, skannattu todistus |

Jokaisella kohdetyypillä on oma luettelonsa Gramps Webissä. Katso [Luettelot](../lists/).

## Henkilöt ja perheet

Vanhempia ja lapsia ei linkitetä suoraan toisiinsa, vaan **perheen** kautta. Perheellä voi olla enintään kaksi kumppania ja kuinka monta lasta tahansa:

- Sinut ja vanhempasi linkittää toisiinsa perhe, jossa olet lapsena.
- Sisaruksesi ovat saman perheen muita lapsia.
- Sinä ja puolisosi muodostatte toisen perheen, jossa olette kumppaneita yhdessä lastenne kanssa.

Henkilö voi olla lapsena yhdessä perheessä ja kumppanina useissa perheissä. Jokaisella lapsella on suhde kumpaankin vanhempaan, kuten syntymä-, adoptio- tai uusperhesuhde, ja jokaisella perheellä on suhteen tyyppi, kuten avioliitto tai siviililiitto.

Tästä syystä henkilölle ”vanhempien lisääminen” tarkoittaa henkilön lisäämistä lapseksi perheeseen – tämän [puukaavio](../tree-edit/) tekee puolestasi yhdellä kertaa.

## Tapahtumat

Syntymä, kuolema tai avioliitto ei ole henkilön kenttä, vaan oma **tapahtumansa**, jolla on tyyppi, päivämäärä, paikka ja kuvaus. Henkilöt linkitetään tapahtumaan **roolin** avulla: henkilö, jonka syntymästä on kyse, on roolissa ”Ensisijainen”, kun taas joku toinen voidaan linkittää samaan tapahtumaan todistajana.

Pariskuntaa koskevat tapahtumat, kuten avioliitto, kuuluvat perheelle eivätkä kummallekaan kumppanille. Tapahtuma voi olla myös usean henkilön yhteinen – esimerkiksi koko talouden sisältävä väestönlaskentamerkintä – sen sijaan, että se syötettäisiin kerran henkilöä kohden.

Tämä vaikuttaa muokkaamiseen. Tapahtuma itse – sen tyyppi, päivämäärä, paikka ja kuvaus – on sama kaikille siihen linkitetyille, joten jaetun tapahtuman muokkaaminen yhden henkilön sivulta muuttaa sitä kaikkien osalta. Siksi muokkausikkunassa muut osallistujat näytetään ensin, ja kentät muuttuvat muokattaviksi vasta, kun valitset **Muokkaa kaikkien osalta**. Henkilön tapahtumaan liittyvään linkkiin kuuluvat tiedot – rooli sekä viitteet, muistiinpanot ja vain kyseiseen henkilöön sovellettavat määritteet – muokataan tapahtuman sivulla muokkaustilan **Osallistujat**-välilehdellä. Siellä voit myös lisätä ja poistaa osallistujia. Esimerkiksi kummivanhemman rooli ja muistiinpano ”allekirjoitti puumerkillä” kuuluvat kummivanhemman ja kasteen väliseen linkkiin, eivät itse kasteeseen.

Sama koskee tietueen muita osia. Nimillä, määritteillä, osoitteilla, lapsen ja perheen välisellä linkillä sekä mediaobjektiin johtavalla linkillä voi olla omat viitteensä ja muistiinpanonsa – esimerkiksi viite nimelle, joka löytyy vain yhdestä lähteestä. Lisää ne rivin muokkausikkunassa; medialinkin tapauksessa napsauta galleriassa sen ruudussa olevaa kynää.

## Jaetut kohteet: paikat ja lähteet

Paikat, lähteet, viitteet, säilytyspaikat, muistiinpanot ja mediaobjektit ovat itsenäisiä kohteita, ja mikä tahansa määrä muita kohteita voi viitata samaan kohteeseen. Tästä seuraa muutamia asioita:

- **Luo kerran, valitse monta kertaa.** Kylä, jossa kymmenen esi-isääsi syntyi, on yksi paikka, joka valitaan kymmenessä syntymätapahtumassa. Jos korjaat sen nimen tai koordinaatit, korjaus koskee kaikkia käyttökertoja.
- **Luo kohde ennen sen valitsemista.** Gramps Webin lomakkeissa valitaan jo olemassa olevia paikkoja ja lähteitä. Luo uusi paikka tai lähde ensin sovelluksen yläpalkin **+** (Lisää) -painikkeella.
- **Paikat ovat sisäkkäisiä.** Suurempi paikka voi sisältää pienemmän – maakunta voi sisältää kylän ja maa maakunnan – joten koko hierarkiaa ei tarvitse toistaa jokaisen kylän kohdalla.
- **Lähteet ja viitteet ovat erillisiä.** Lähde on koko rippikirja; viite on tietty tosiasiaa tukeva merkintä, johon liittyvät sivu, päivämäärä ja luottamuksesi siihen. Samaan lähteeseen voi viitata useita viitteitä.

Jos olet vahingossa luonut saman paikan tai lähteen kahdesti, voit [yhdistää kaksoiskappaleet](../lists/#merge).

## Kohteen sivun muokkaaminen

Lähteen, säilytyspaikan tai mediaobjektin sivulla voit muuttaa sen nimeä muokkaustilassa napsauttamalla otsikkoa (mediaobjektin tapauksessa sen kuvausta). Tallenna painamalla Enter-näppäintä, napsauttamalla ✓ tai napsauttamalla muualle; peruuta painamalla Esc-näppäintä tai napsauttamalla ✕.

Useimmat kohteen sivulla olevat luettelot säilyttävät antamasi järjestyksen, esimerkiksi tapahtumat, nimet, määritteet, osoitteet, viitteet tai perheen lapset. Valitse muokkaustilassa rivi ja siirrä sitä ylös- tai alaspäin painikkeilla tai vedä se uuteen kohtaan: hiirellä paina riviä ja siirrä sitä; kosketusnäytöllä paina riviä ja pidä sitä painettuna, kunnes se irtoaa. Peruuta vetäminen painamalla Esc-näppäintä. Galleriassa olevat mediat voi järjestää samalla tavalla uudelleen. Katso [Profiilikuvat](../media/#profile-pictures).

## Kotihenkilö

Kotihenkilö on henkilö, josta sukupuukaaviot alkavat, ja raporttien oletusarvoinen aloituspiste. Katso [Ensimmäinen kirjautuminen](../first-login/) ohjeista sen määrittämiseen.

:::note[Poikkeaa Gramps Desktopista]
Gramps Desktopissa kotihenkilö tallennetaan sukupuutietokantaan, joten se on sama kaikille tietokannan avaaville. Gramps Web ei käytä sitä. Sen sijaan kotihenkilö tallennetaan selaimeesi erikseen kutakin puuta varten: sitä ei jaeta muiden käyttäjien kanssa eikä se seuraa sinua toiseen selaimeen tai laitteeseen. Kun tuot puun Gramps Desktopista tai käytät Gramps Webiä toisella laitteella, sinun on määritettävä se uudelleen.
:::

## Suositeltu järjestys

Kun syötät uuden perheen käsin, tämä järjestys auttaa välttämään siirtymistä edestakaisin lomakkeiden välillä:

1. **Paikat ja lähteet.** Luo tarvitsemasi paikat ja, jos tallennat lähteitä, lähde, jota käytät.
2. **Henkilöt.** Lisää henkilöt syntymä- ja kuolinaikoineen ja -paikkoineen. Tämä on nopeinta muokkaamalla Sukupuu-kaaviota, joka luo perheet puolestasi – katso [Aloita uusi puu](../start-tree/) ja [Sukupuun muokkaaminen](../tree-edit/).
3. **Muut tapahtumat.** Avaa perhe (esimerkiksi henkilön Suhteet-välilehdeltä) lisätäksesi avioliiton ja avaa henkilön sivu lisätäksesi muita tapahtumia.
4. **Viitteet.** Lisää lähteen tukeman henkilön, tapahtuman tai muun kohteen Lähdeviitteet-välilehdellä uusi viite, valitse lähde ja syötä sivu.
5. **Muistiinpanot ja media.** Liitä puhtaaksikirjoituksia, valokuvia ja skannauksia – katso [Mediatiedostojen lisääminen](../media/).

## Päivämäärien syöttäminen

Päivämäärä syötetään erillisinä vuoden, kuukauden ja päivän kenttinä, jotka voi täyttää myös päivämäärävalitsimella. Jätä tietämättäsi osat pois: pelkkä vuosi on kelvollinen päivämäärä.
Sen sijaan että arvaat tarkan päivän, kuvaa se, minkä todella tiedät, valitsemalla päivämäärän tyyppi kenttien yläpuolella olevilla tunnisteilla. Tunnisteiden alla oleva vihje selittää valitun tyypin:

| Mitä tiedät | Tyyppi | Esimerkki |
|---|---|---|
| Tarkan päivämäärän tai osan siitä | Tavallinen | 12. maaliskuuta 1850 tai pelkkä 1850 |
| Likimääräisen päivämäärän | Noin | noin 1850 |
| Rajan | Ennen, Jälkeen | ennen vuotta 1900 |
| Päivämäärä sijoittuu jollekin ajanjaksolle | Väli | vuosien 1850 ja 1855 välillä (kentät ”Aikaisin” ja ”Myöhäisin”) |
| Jokin kesti tietyn ajanjakson | Ajanjakso | vuodesta 1850 vuoteen 1855 |

Ajanjaksossa kumpi tahansa kahdesta päivämäärästä (”Alkaen” ja ”Päättyen”) voi olla tyhjä, joten ”vuodesta 1850” tai ”vuoteen 1855” on ajanjakso, jolla on vain yksi päivämäärä.

**Laatu**- ja **Kalenteri**-kentät ovat **Lisää vaihtoehtoja** -kohdassa, joka avautuu automaattisesti, kun päivämäärässä käytetään jompaakumpaa niistä. Laatu kertoo, miten päädyit päivämäärään: ”Arvioitu” tarkoittaa perusteltua arvausta ja ”Laskettu” muista tiedoista johdettua päivämäärää, kuten kuolinhetken iästä laskettua syntymävuotta.

:::caution[Noin- ja arvioidut päivämäärät kattavat 50 vuotta kumpaankin suuntaan]
Kun Gramps vertaa päivämääriä, se käsittelee ”noin”-tyyppisen päivämäärän – ja minkä tahansa päivämäärän, jonka laatu on ”Arvioitu” – ajanjaksona, joka ulottuu 50 vuotta ennen annettua päivämäärää ja 50 vuotta sen jälkeen. Esimerkiksi kun Henkilöt-luettelo suodatetaan vuosina 1840–1860 syntyneisiin henkilöihin, mukaan tulee myös henkilö, joka on syntynyt ”noin vuonna 1880”, koska kyseisen päivämäärän katsotaan kattavan vuodet 1830–1930. Samalla tavalla ”ennen”- ja ”jälkeen”-päivämäärien katsotaan ulottuvan enintään 50 vuotta ennen päivämäärää tai sen jälkeen.

Tämä voi johtaa yllättäviin tuloksiin, joten käytä ”noin”-tyyppiä ja ”Arvioitu”-laatua vain, kun et pysty rajaamaan päivämäärää tarkemmin. Jos tiedät lyhyemmän ajanjakson, väli, kuten ”vuosien 1878 ja 1882 välillä”, on täsmällisempi.
:::

Kalenterin avulla voit syöttää päivämäärän alkuperäisessä asiakirjassa käytetyn kalenterin mukaisesti, kuten juliaanisen kalenterin mukaan, sen sijaan että muuntaisit päivämäärän itse.
