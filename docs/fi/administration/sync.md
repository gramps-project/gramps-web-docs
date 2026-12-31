---
title: Gramps Webin ja Gramps Desktopin synkronointi
description: 'Gramps Desktopin ja Gramps Webin pitäminen synkronoituna Gramps Web Sync -lisäosalla: asennus, käyttö ja vianmääritys.'
---

*Gramps Web Sync* on Grampsin lisäosa, joka synkronoi työpöytätietokoneesi Gramps-tietokannan Gramps Webin kanssa, mediatiedostot mukaan lukien. Kummallakin puolella tehdyt muutokset siirretään toiselle puolelle, joten voit työskennellä paikallisesti ja verkossa saman sukupuun parissa.

Kuten mikään synkronointityökalu, tämä ei ole varmuuskopio: jos poistat jotain toiselta puolelta, se poistetaan myös toiselta puolelta. Säilytä sukupuustasi säännölliset varmuuskopiot Gramps XML -muodossa.

## Asennus

Lisäosa vaatii Gramps 6.0:n, joka toimii Python 3.10:llä tai uudemmalla. Se on saatavilla Gramps Desktopissa, ja sen voi asentaa [tavalliseen tapaan](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Tässä dokumentaatiossa kuvataan lisäosan uusin versio. Päivitä se tarvittaessa Grampsin lisäosien hallinnalla.

Työpöytätietokoneessasi ja palvelimellasi on oltava sama Gramps-versio. Version muoto on `MAJOR.MINOR.PATCH`, ja arvojen `MAJOR` ja `MINOR` on oltava samat. Katso kohdasta [Ohjeen pyytäminen](../../help/help/), miten saat selville palvelimellasi käytössä olevan Gramps-version.

### Palvelinvaatimukset

Lisäosa tarkistaa palvelimesta kaksi asiaa heti yhteyden muodostamisen jälkeen, ennen kuin mitään ladataan, ja keskeyttää toiminnan ilmoituksella, jos jompikumpi vaatimus ei täyty:

- **Gramps Web API:n versio 3.x.** Tämä Gramps 6.0:lle tarkoitettu lisäosan versio toimii Gramps Web API 3:n kanssa. Vanhempi palvelin on päivitettävä. Uudempaa API:n pääversiota käyttävä palvelin tarvitsee uudemman Gramps-version, ei uudempaa lisäosaa, koska kukin Gramps-julkaisusarja vastaa yhtä API-versiota. Löydät palvelimesi version Gramps Webin kohdasta *Asetukset ▸ Järjestelmätiedot*.
- **Taustatehtäväjono.** Muutokset otetaan palvelimella käyttöön taustatehtävänä. Ilman tehtäväjonoa toiminto suoritettaisiin synkronisesti ja aikakatkaisu tapahtuisi millä tahansa todellisella sukupuulla.

Etätietokannan muutosten käyttöönottoa varten tarvitset käyttäjätilin, jolla on editorin, omistajan tai ylläpitäjän rooli.

### Sisäänkirjautuneena pysyminen (valinnainen)

Asenna `keyring` (esim. `sudo apt install python3-keyring` tai `sudo dnf install python3-keyring`), jotta lisäosa voi pitää sinut sisäänkirjautuneena. Katso kohta [Yhdistäminen](#connecting). macOS:ssä tämä ei ole tarpeen, koska lisäosa käyttää macOS:n avainnippua. Jos avainnippua ei voi käyttää, lisäosa ilmoittaa siitä ja jatkaa ilman sitä – sinulta kysytään tällöin salasanaa joka kerta.

Grampsin **Snap**-paketissa järjestelmän avainnippu on eristyksen vuoksi estetty, kunnes liität rajapinnan kerran. Lisäosa näyttää tämän komennon havaitessaan tilanteen:

```bash
snap connect gramps:password-manager-service
```

Monissa Gnome-työpöytäkokoonpanoissa [python keyringin virheen](https://github.com/jaraco/keyring/issues/496) vuoksi sinun on luotava asetustiedosto `~/.config/python_keyring/keyringrc.cfg`, jonka sisältö on seuraava:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Käyttö

Lisäosa on käytettävissä Grampsissa kohdassa *Työkalut ▸ Sukupuun käsittely ▸ Gramps&nbsp;Web&nbsp;Sync*. Kun olet vahvistanut valintaikkunan varoituksen kumoamishistorian hylkäämisestä, synkronointi-ikkuna avautuu. Paikalliseen puuhusi tai palvelimeen ei tehdä muutoksia, ennen kuin vahvistat ne erikseen.

Ikkunan yläreunassa oleva palkki näyttää synkronoitavan sukupuun nimen, siihen liittyvän tilin ja osoitteen sekä viimeisimmän synkronoinnin ajankohdan. Alareunassa näytetään lisäosan ja palvelimen Web API:n versiot, mikä on hyödyllistä ongelmasta ilmoitettaessa.

### Yhdistäminen

Jos olet synkronoinut tämän sukupuun aiemmin ja pysynyt sisäänkirjautuneena, lisäosa muodostaa yhteyden heti avautuessaan ja siirtyy suoraan vertailuun. Muussa tapauksessa se pyytää Gramps Web -instanssisi perusosoitetta (esimerkki: `https://mygrampsweb.com/`), käyttäjänimeäsi ja salasanaasi.

URL-osoite ja käyttäjänimi tallennetaan salaamattomana tekstinä Grampsin käyttäjähakemistoon. Jos **Pysy kirjautuneena** on valittuna, lisäosa ei tallenna salasanaasi: se luo tätä tietokonetta varten synkronointitunnisteen, jonka nimi on ”Gramps Web Sync on” ja tietokoneen nimi, ja tallentaa sen järjestelmäsi salasananhallintaan. Tunnisteella voi lukea ja muuttaa vain sukupuuta, ei käyttäjätiliäsi. Voit tarkastella ja mitätöidä tunnistetta Gramps Webissä kohdassa [*Käyttäjäasetukset ▸ Käyttöoikeustunnisteet*](../../user-guide/settings/), esimerkiksi kadonneen kannettavan tietokoneen tapauksessa. Tämän jälkeen lisäosa pyytää salasanaasi uudelleen. Uudelleen sisäänkirjautuminen korvaa tämän tietokoneen aiemman tunnisteen. Gramps Web API:n versiota 3.23 vanhemmissa palvelimissa ei ole synkronointitunnisteita, joten salasana tallennetaan niiden sijaan. **Pysy kirjautuneena** -valinnan poistaminen poistaa kyseistä palvelinta varten tallennetut tiedot. Jos annat osoitteen, joka alkaa `http://` eikä `https://`, lisäosa varoittaa kirjoittaessasi, koska salasanasi lähetettäisiin salaamattomana.

Jokainen palvelin, jonka kanssa synkronoit, tallennetaan erikseen yhdessä oman viimeisimmän synkronoinnin ajankohdan kanssa, joten voit vuorotella kahden palvelimen välillä häiritsemättä kumpaakaan. Kussakin merkinnässä tallennetaan myös se paikallinen sukupuu, josta viimeisin synkronointi tehtiin. Lisäosa muodostaa yhteyden automaattisesti vain, jos tämä vastaa avaamaasi puuta. Muussa tapauksessa se näyttää yhteystiedot ja odottaa, että painat *Yhdistä*.

Kun mitään ei kirjoiteta, käytettävissä on kaksi toimintoa:

- **Vaihda palvelinta…** yläpalkissa palauttaa yhteystietoihin, jotta voit ohjata tämän puun eri palvelimeen. Se keskeyttää käynnissä olevan vertailun sen sijaan, että joutuisit odottamaan sen valmistumista.
- **Unohda tämä palvelin** yhteyspaneelissa poistaa tallennetun osoitteen, käyttäjänimen ja synkronointitunnisteen tai salasanan sekä tiedon siitä, milloin tämä puu synkronoitiin viimeksi. Seuraavassa synkronoinnissa kahta puuta verrataan alusta alkaen. Synkronointitunniste säilyy palvelimella voimassa, kunnes mitätöit sen Gramps Webissä kohdassa *Käyttäjäasetukset ▸ Käyttöoikeustunnisteet*.

### Muutosten tarkastelu

Lisäosa vertaa paikallisia ja etätietokantoja ja näyttää ehdottamansa toimet ryhmiteltynä sen mukaan, kumpaa tietokantaa ne muuttavat:

```
▾ Muutetaan tässä tietokoneessa (7 objektia)
    ▾ Lisätään 3 objektia
        Henkilö   John Smith        I0123
    ▾ Päivitetään 4 objektia
        …
▾ Muutetaan palvelimella (5 objektia)
    …
```

Kullakin rivillä nimetään objekti, joten näet, kuka tai mikä vaikuttuu, sen sijaan että näkisit vain Gramps-tunnisteen. Jos jotain poistetaan, luettelon yläpuolella oleva huomautus kertoo objektien määrän ja sen, kummalla puolella ne poistetaan.

Näet, miksi objekti on lueteltu päivitettäväksi tai yhdistettäväksi, valitsemalla sen. Luettelon alla oleva taulukko näyttää kentät, joissa tämän tietokoneen version ja palvelimella olevan version välillä on eroja. Pitkiä arvoja lyhennetään tässä. **Kopioi erot** kopioi ne kokonaisuudessaan esimerkiksi foorumilla kysymistä varten.

Toteuta luettelon kuvaamat toimet painamalla **Ota käyttöön**.

Synkronointi-ikkuna ei estä muun Grampsin käyttöä, joten voit jatkaa työskentelyä luettelon ollessa avoinna. Jos muokkaat sillä välin objektia, johon muutokset vaikuttavat, lisäosa havaitsee tämän, kun painat Ota käyttöön, keskeyttää toiminnan muuttamatta mitään ja pyytää sinua vertaamaan uudelleen.

#### Synkronointitila

Synkronointitila valitaan muutosluettelon yläpuolelta. Tilan muuttaminen muodostaa luettelon uudelleen, koska tila määrittää, mitä kustakin erosta seuraa.

- **Kaksisuuntainen synkronointi** (oletus) – kummaltakin puolelta tulevat muutokset yhdistetään. Molemmissa paikoissa muokatut objektit yhdistetään. Jos kummallekin puolelle lisättiin eri objektit samalla Gramps-tunnisteella, tällä tietokoneella lisätty objekti saa uuden tunnisteen.
- **Palauta palvelin tämän tietokoneen mukaiseksi** – palvelin saatetaan vastaamaan tätä tietokonetta. Kaikki vain palvelimella tehdyt muutokset hylätään.
- **Palauta tämä tietokone palvelimen mukaiseksi** – tämä tietokone saatetaan vastaamaan palvelinta. Kaikki vain täällä tehdyt muutokset hylätään.

Ennen versiota 1.5 käytettävissä ollut **yhdistämistila** on poistettu. Se erosi kaksisuuntaisesta synkronoinnista vain siinä, että se palautti toiselta puolelta poistetut objektit sen sijaan, että olisi välittänyt poiston. Jos käytit sitä, käytä kaksisuuntaista synkronointia ja palauta varmuuskopiosta kaikki säilytettävät tiedot.

### Mediatiedostot

Mediatiedostot käsitellään osana samaa vahvistusta, ei erillisenä vaiheena. Jos tiedostoja on siirrettävä, luettelon alla oleva valintaruutu tarjoaa niiden siirtämistä:

```
[x] Siirrä myös 12 mediatiedostoa (4 ladattavaa, 8 lähetettävää)
```

Poista valinta, jos haluat synkronoida objektimuutokset koskematta tiedostoihin.

Kummaltakin puolelta puuttuvat tiedostot luetellaan erikseen, koska niille ei voida tehdä mitään:

```
2 mediatiedostoa puuttuu molemmilta puolilta, eikä niitä voi siirtää.
```

Mediatiedostojen synkronoinnilla on kaksi rajoitusta:

- Jos paikallisen tiedoston tarkistussumma eroaa Gramps-tietokantaan tallennetusta tarkistussummasta (näin voi käydä esimerkiksi Grampsiin lisäämisen jälkeen muokatuille Word-tiedostoille), lataus palvelimelle epäonnistuu virheilmoituksella.
- Työkalu ei tarkista kaikkien paikallisten tiedostojen eheyttä. Jos mediatieto-objektille tallennetussa polussa on tiedosto, joka eroaa palvelimella olevasta tiedostosta, työkalu ei havaitse sitä. Käytä Media Verify Addon -lisäosaa virheellisten tarkistussummien sisältävien tiedostojen löytämiseen.

### Jos synkronointi epäonnistuu

Jos synkronointi epäonnistuu kesken kaiken – esimerkiksi yhteyden katkeamisen vuoksi – lisäosa ilmoittaa jo käyttöön ottamansa muutokset ja tarjoaa vaihtoehtoa **Yritä uudelleen**. Tällöin jatketaan epäonnistuneesta vaiheesta eikä aloiteta alusta. Etäpuun ladattu kopio säilytetään, joten uudelleen yrittäminen ei lataa eikä vertaa sitä toista kertaa.

Virheen tekniset tiedot ovat käytettävissä *Tiedot*-laajentimen takana. Niiden kopioimiseen virheraporttia varten on painike.

## Vianmääritys

**Odottamattomat muutokset.** Jos lisäosa ehdottaa hälyttävän suurta määrää poistoja, tarkista ensin yläpalkki: se nimeää palvelimella olevan sukupuun, johon olet aikeissa kirjoittaa. Puun synkronointi palvelimella olevan *eri* puun kanssa aiheuttaa täsmälleen tämän oireen.

Jos monia muokkaamattomia objekteja luetellaan muuttuneiksi molemmilla puolilla, [valitse yksi](#reviewing-the-changes) nähdäksesi, mikä eroaa. Ero voi olla vaikeasti havaittavissa muualla, esimerkiksi eri muodossa olevat Gramps-tunnisteet (`N0850` toisella puolella, `N00850` toisella) tai näkymättömät merkit, kuten rivinvaihdot. Jos otat muutokset käyttöön, yhdistetyt objektit säilyttävät palvelimella olevan Gramps-tunnisteen.

Jos tämä ei selitä asiaa, odottamattomat erot voivat johtua toisen tietokannan epäjohdonmukaisuuksista tai siitä, että tietokoneesi ja palvelimesi kellot eivät ole synkronissa. Tarkista, että molemmat kellot on asetettu oikein (aikavyöhykkeellä ei ole merkitystä, koska työkalu käyttää Unix-aikaleimoja), ja suorita paikalliselle tietokannallesi tarkistus- ja korjaustyökalu. Viimeisenä keinona vie paikallinen tietokantasi Gramps XML -muotoon ja tuo se uuteen, tyhjään tietokantaan. Tämä on häviötön toiminto, mutta varmistaa, että kaikki tiedot tallennetaan yhdenmukaisesti.

**Mediatiedostovirheet.** Epäonnistunut lataus palvelimelle johtuu usein levyllä olevan tiedoston tarkistussumman ja paikalliseen Gramps-tietokantaan tallennetun tarkistussumman erosta. Näin tapahtuu muokattaville tiedostoille, kuten Grampsin ulkopuolella muokatuille toimistoasiakirjoille. Käytä Gramps Media Verify Addon -lisäosaa tarkistussummien korjaamiseen.

**Käyttöoikeusvirheet.** Tarkista Gramps Web -käyttäjätilisi rooli: vain editorit, omistajat ja ylläpitäjät voivat ottaa muutoksia käyttöön etätietokannassa.

### Ohjeen pyytäminen

Jos mikään edellä mainittu ei auta, pyydä yhteisöltä apua kirjoittamalla viesti [Gramps-foorumin Gramps Web -kategoriaan](https://gramps.discourse.group/c/gramps-web/28). Ilmoita seuraavat tiedot:

- Gramps Web Sync -lisäosan versio, joka näkyy synkronointi-ikkunan alareunassa palvelimen Web API -version vieressä (ja käytäthän uusinta julkaistua versiota)
- käyttämäsi Gramps Desktopin versio
- Gramps Webin versiotiedot, jotka löytyvät kohdasta *Asetukset ▸ Järjestelmätiedot*
- kaikki Gramps Web -asennustasi koskevat tiedot (itse isännöity, Grampshub, ...)
- Gramps Web -palvelimesi lokien tuloste, jos sinulla on pääsy niihin (Dockeria käytettäessä: `docker compose logs --tail 100 grampsweb` ja `docker compose logs --tail 100 grampsweb-celery`)

Jos sinua pyydetään toimittamaan virheen selvitysloki, käynnistä Gramps [komentoriviltä](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) virheenkorjausloki käytössä ja toista ongelma:

```bash
gramps --debug grampswebsync
```

## Taustaa: miten lisäosa toimii

Lisäosan tarkoitus on pitää paikallinen Gramps-tietokanta synkronoituna etäisen Gramps Web -tietokannan kanssa ja mahdollistaa sekä paikalliset että etämuutokset (yhteistyömuokkauksen).

Se **ei sovellu**

- synkronointiin tietokannan kanssa, joka ei ole paikallisen tietokannan suora johdannainen (alkuperänä tietokannan kopio tai Gramps XML -vienti/tuonti),
- kahden tietokannan yhdistämiseen, kun kummallakin puolella on suuri määrä yhdistämistä varten manuaalista huomiota vaativia muutoksia. Käytä tähän tarkoitukseen erinomaista [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) -työkalua.

Toimintaperiaatteet ovat yksinkertaiset:

- Se vertaa paikallisia ja etätietokantoja.
- Jos eroja on, se tarkistaa viimeksi samanlaisen objektin aikaleiman; kutsutaan sitä nimellä **t**.
- Jos toisessa tietokannassa on objekti, joka on muuttunut **t**:n jälkeen, mutta toisessa ei ole sitä, objekti synkronoidaan molempiin tietokantoihin (oletetaan uusi objekti).
- Jos objekti puuttuu toisesta tietokannasta ja se on muuttunut viimeksi ennen **t**:tä, se poistetaan molemmista tietokannoista (oletetaan poistettu objekti).
- Jos objekti on erilainen mutta muuttunut **t**:n jälkeen vain toisessa tietokannassa, se synkronoidaan toiseen tietokantaan (oletetaan muokattu objekti).
- Jos objekti on erilainen mutta muuttunut **t**:n jälkeen molemmissa tietokannoissa, ne yhdistetään (oletetaan ristiriitainen muutos).

Viimeisimmän onnistuneen synkronoinnin ajankohta tallennetaan myös erikseen kullekin palvelimelle, ja sitä käytetään arvona **t**, jos se on uudempi kuin viimeisimmän samanlaisen objektin ajankohta.

Tämä algoritmi on yksinkertainen ja luotettava, koska synkronointihistoriaa ei tarvitse seurata. Se toimii kuitenkin parhaiten, kun *synkronoit usein*.
