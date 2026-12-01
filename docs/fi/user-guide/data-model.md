---
title: Miten Gramps järjestää tiedot
description: Miten Gramps ja Gramps Web järjestävät sukupuun toisiinsa linkitettyinä henkilöinä, perheinä, tapahtumina, paikkoina ja lähteinä sekä miten päivämääriä syötetään.
---

Gramps Web tallentaa sukupuun kaavion sijaan erillisinä objekteina – henkilöinä, perheinä, tapahtumina, paikkoina, lähteinä ja niin edelleen – jotka on linkitetty toisiinsa. Kun ymmärrät, miten nämä objektit liittyvät toisiinsa, tietojen syöttämisestä tulee ennakoitavaa: kaiken, mihin haluat luoda linkin, on oltava olemassa ensin.

Gramps Web käyttää samaa tietomallia kuin Gramps Desktop, joten kaikki tällä sivulla koskee molempia.

## Rakennuspalikat

| Objekti | Mitä se edustaa | Esimerkkejä |
|---|---|---|
| Henkilö | Yksittäinen henkilö | Sinä, isoäitisi |
| Perhe | Pari, heidän lapsensa tai molemmat | Vanhempasi ja heidän lapsensa |
| Tapahtuma | Jotakin, mitä tapahtui, sekä päivämäärä ja paikka | Syntymä, avioliitto, väestönlaskenta, maastamuutto |
| Paikka | Maantieteellinen sijainti | Kylä, seurakunta, maa |
| Lähde | Asiakirja tai tietokokoelma | Seurakuntarekisteri, väestönlaskenta, kirja |
| Viite | Tietty viittaus lähteen sisällä | Seurakuntarekisterin sivu 12, merkintä 3 |
| Säilytyspaikka | Missä lähdettä säilytetään | Arkisto, kirjasto, verkkosivusto |
| Muistiinpano | Vapaamuotoinen teksti | Puhtaaksikirjoitus, tutkimushuomiot |
| Mediaobjekti | Tiedosto | Valokuva, skannattu todistus |

Jokaisella objektityypillä on oma luettelonsa Gramps Webissä, katso [Luettelot](../lists/).

## Henkilöt ja perheet

Vanhempia ja lapsia ei linkitetä suoraan toisiinsa, vaan **perheen** kautta. Perheellä voi olla enintään kaksi puolisoa ja mikä tahansa määrä lapsia:

- Sinut ja vanhempasi linkittää toisiinsa perhe, jossa olet lapsena.
- Sisaruksesi ovat saman perheen muita lapsia.
- Sinä ja puolisosi muodostatte toisen perheen, jossa olette puolisoina yhdessä lastenne kanssa.

Henkilö voi olla lapsena yhdessä perheessä ja puolisona useissa perheissä. Jokaisella lapsella on suhteensa kumpaankin vanhempaan, kuten biologinen lapsi, adoptiolapsi tai puolison lapsi, ja jokaisella perheellä on suhteen tyyppi, kuten avioliitto tai siviililiitto.

Siksi henkilön ”vanhempien lisääminen” tarkoittaa henkilön lisäämistä lapseksi perheeseen – tämän [puukaavio](../tree-edit/) tekee puolestasi yhdellä vaiheella.

## Tapahtumat

Syntymä, kuolema tai avioliitto ei ole henkilön kenttä, vaan erillinen **tapahtuma**, jolla on tyyppi, päivämäärä, paikka ja kuvaus. Henkilöt linkitetään tapahtumaan **roolilla**: henkilö, jonka syntymästä on kyse, on rooliltaan ”Ensisijainen”, kun taas joku toinen voidaan linkittää samaan tapahtumaan todistajana.

Paria koskevat tapahtumat, kuten avioliitto, kuuluvat perheelle eivätkä kummallekaan puolisolle. Tapahtuma voi olla myös useiden henkilöiden yhteinen – esimerkiksi koko talouden luetteleva väestönlaskentatietue – sen sijaan että se syötettäisiin kerran henkilöä kohden.

Tämä vaikuttaa muokkaamiseen. Tapahtuma itsessään – sen tyyppi, päivämäärä, paikka ja kuvaus – on sama kaikille siihen linkitetyille, joten jaetun tapahtuman muokkaaminen yhden henkilön sivulta muuttaa sitä kaikkien osalta. Muokkausikkuna näyttää siksi ensin muut osallistujat, ja kentät muuttuvat muokattaviksi vasta, kun valitset **Muokkaa kaikkien osalta**. Henkilön tapahtumaan liittyvään linkkiin kuuluvat asiat – rooli sekä vain kyseistä henkilöä koskevat viitteet, muistiinpanot ja määritteet – muokataan tapahtuman sivulla, muokkaustilan **Osallistujat**-välilehdellä. Siellä voit myös lisätä ja poistaa osallistujia. Esimerkiksi kummivanhemman rooli ja muistiinpano ”allekirjoitettu puumerkillä” kuuluvat kummivanhemman kasteeseen liittyvään linkkiin, eivät itse kasteeseen.

## Jaetut objektit: paikat ja lähteet

Paikat, lähteet, viitteet, säilytyspaikat, muistiinpanot ja mediaobjektit ovat olemassa itsenäisinä, ja mikä tahansa määrä muita objekteja voi viitata samaan objektiin. Tästä seuraa muutamia asioita:

- **Luo kerran, valitse monta kertaa.** Kylä, jossa kymmenen esi-isääsi syntyi, on yksi paikka, joka valitaan kymmenessä syntymätapahtumassa. Jos korjaat sen nimen tai koordinaatit, korjaus koskee kaikkia tapauksia.
- **Luo objekti ennen sen valitsemista.** Gramps Webin lomakkeissa valitaan jo olemassa olevia paikkoja ja lähteitä. Luo uusi paikka tai lähde ensin sovelluspalkin yläosassa olevalla **+** (Lisää) -painikkeella.
- **Paikat ovat sisäkkäisiä.** Paikka voi olla suuremman paikan sisällä – kylä maakunnan alueella ja maakunta maassa – joten sinun ei tarvitse toistaa koko hierarkiaa jokaiselle kylälle.
- **Lähteet ja viitteet ovat erillisiä.** Lähde on koko seurakuntarekisteri; viite on tietty tosiasiaa tukeva merkintä, joka sisältää sivun, päivämäärän ja luottamuksesi siihen. Sama lähde voi sisältää useita viitteitä.

Jos olet vahingossa luonut saman paikan tai lähteen kahdesti, voit [yhdistää kaksoiskappaleet](../lists/#merge).

## Objektin sivun muokkaaminen

Lähteen, säilytyspaikan tai mediaobjektin sivulla voit muuttaa otsikkoa napsauttamalla sitä muokkaustilassa (mediaobjektin kohdalla sen kuvausta). Tallenna painamalla Enter-näppäintä, napsauttamalla ✓ tai napsauttamalla muualle; peruuta painamalla Esc-näppäintä tai napsauttamalla ✕.

Useimmat objektin sivulla olevat luettelot säilyttävät antamasi järjestyksen, esimerkiksi tapahtumat, nimet, määritteet, osoitteet, viitteet tai perheen lapset. Valitse muokkaustilassa rivi ja siirrä sitä ylös- ja alas-painikkeilla tai vedä se uuteen sijaintiinsa: hiirellä paina riviä ja siirrä sitä; kosketusnäytöllä paina riviä ja pidä sitä painettuna, kunnes se nousee. Peruuta vetäminen painamalla Esc-näppäintä. Gallerian mediaobjektit voidaan järjestää uudelleen samalla tavalla, katso [Profiilikuvat](../media/#profile-pictures).

## Kotihenkilö

Kotihenkilö on henkilö, josta sukupuukaaviot alkavat, ja raporttien oletusarvoinen lähtökohta. Katso [Ensimmäinen kirjautuminen](../first-login/) ja lue, miten se asetetaan.

:::note[Poikkeaa Gramps Desktopista]
Gramps Desktopissa kotihenkilö tallennetaan sukupuutietokantaan, joten se on sama kaikille kyseisen tietokannan avaaville. Gramps Web ei käytä sitä. Sen sijaan kotihenkilö tallennetaan selaimeesi erikseen jokaiselle puulle: sitä ei jaeta muiden käyttäjien kanssa, eikä se seuraa sinua toiseen selaimeen tai laitteeseen. Kun olet tuonut puun Gramps Desktopista tai käytät Gramps Webiä toisella laitteella, sinun on asetettava se uudelleen.
:::

## Suositeltu järjestys

Kun syötät uuden perheen käsin, tämä järjestys välttää lomakkeiden välillä edestakaisin siirtymistä:

1. **Paikat ja lähteet.** Luo tarvitsemasi paikat ja, jos tallennat lähteitä, lähde, jota käytät.
2. **Henkilöt.** Lisää henkilöt syntymä- ja kuolinaikoineen sekä -paikkoineen. Tämä on nopeinta sukupuun muokkaustilassa, joka luo perheet puolestasi – katso [Aloita uusi puu](../start-tree/) ja [Sukupuun muokkaaminen](../tree-edit/).
3. **Muut tapahtumat.** Avaa perhe (esimerkiksi henkilön Sukulaisuussuhteet-välilehdeltä) lisätäksesi avioliiton ja avaa henkilön sivu lisätäksesi muita tapahtumia.
4. **Viitteet.** Lisää lähteen tukeman henkilön, tapahtuman tai muun objektin Lähdeviitteet-välilehdellä uusi viite, valitse lähde ja syötä sivu.
5. **Muistiinpanot ja media.** Liitä puhtaaksikirjoituksia, valokuvia ja skannauksia – katso [Mediatiedostojen lisääminen](../media/).

## Päivämäärien syöttäminen

Päivämäärä syötetään erillisinä vuoden, kuukauden ja päivän kenttinä, jotka voi täyttää myös päivämäärävalitsimella. Jätä tuntemattomat osat pois: pelkkä vuosi on kelvollinen päivämäärä.
Sen sijaan että arvaat tarkan päivän, kuvaa se, minkä todella tiedät, valitsemalla päivämäärän tyyppi kenttien yläpuolella olevilla tunnisteilla. Tunnisteiden alla oleva vihje selittää valitun tyypin:

| Mitä tiedät | Tyyppi | Esimerkki |
|---|---|---|
| Tarkan päivämäärän tai osan siitä | Tavallinen | 12. maaliskuuta 1850 tai pelkkä 1850 |
| Likimääräisen päivämäärän | Noin | noin 1850 |
| Rajan | Ennen, Jälkeen | ennen vuotta 1900 |
| Päivämäärä sijoittuu johonkin ajanjaksoon | Väli | vuosien 1850 ja 1855 välillä (kentät ”Aikaisin” ja ”Myöhäisin”) |
| Jokin kesti tietyn ajanjakson | Jakso | vuodesta 1850 vuoteen 1855 |

Jaksosta (Span) voidaan jättää kumpi tahansa kahdesta päivämäärästä (”Alkaen” ja ”Päättyen”) tyhjäksi, joten ”vuodesta 1850” tai ”vuoteen 1855” on vain yhden päivämäärän sisältävä jakso.

**Laatu**- ja **Kalenteri**-kentät ovat **Lisää vaihtoehtoja** -kohdassa, joka avautuu automaattisesti, kun päivämäärässä käytetään jompaakumpaa niistä. Laatu kertoo, miten päädyit päivämäärään: ”Arvioitu” tarkoittaa valistunutta arvausta ja ”Laskettu” muista tiedoista johdettua päivämäärää, kuten kuoliniän perusteella laskettua syntymävuotta.

:::caution[Noin- ja arvioidut päivämäärät kattavat 50 vuotta kumpaankin suuntaan]
Kun Gramps vertaa päivämääriä, se käsittelee ”noin”-tyyppisen päivämäärän – ja minkä tahansa päivämäärän, jonka laatu on ”Arvioitu” – vaihteluvälinä, joka ulottuu 50 vuotta ennen annettua päivämäärää ja 50 vuotta sen jälkeen. Jos esimerkiksi suodatat Henkilöt-luetteloa vuosina 1840–1860 syntyneiden henkilöiden mukaan, löydät myös henkilön, joka on syntynyt ”noin 1880”, koska kyseisen päivämäärän katsotaan kattavan vuodet 1830–1930. Samalla tavalla ”ennen” ja ”jälkeen” ulottuvat enintään 50 vuotta ennen päivämäärää tai sen jälkeen.

Tämä voi johtaa yllättäviin tuloksiin, joten käytä ”noin”-tyyppiä ja ”Arvioitu”-laatua vain, kun et voi rajata päivämäärää tarkemmin. Jos tiedät lyhyemmän ajanjakson, väli kuten ”vuosien 1878 ja 1882 välillä” on täsmällisempi.
:::

Kalenterin avulla voit syöttää päivämäärän alkuperäisessä tietueessa käytetyn kalenterin mukaan, kuten juliaanisen kalenterin mukaan, sen sijaan että muuntaisit sen itse.
