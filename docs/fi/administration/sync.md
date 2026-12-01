---
title: Gramps Webin ja Gramps Desktopin synkronointi
description: 'Gramps Desktopin ja Gramps Webin pitäminen synkronoituna Gramps Web Sync -lisäosalla: asennus, käyttö ja vianmääritys.'
---

*Gramps Web Sync* on Grampsin lisäosa, joka synkronoi työpöytätietokoneesi Gramps-tietokannan Gramps Webin kanssa, mukaan lukien mediatiedostot. Kummalla tahansa puolella tehdyt muutokset siirretään toiselle puolelle, joten voit työskennellä paikallisesti ja verkossa saman sukupuun parissa.

Kuten mikään synkronointityökalu, se ei ole varmuuskopio: jos poistat jotain yhdeltä puolelta, se poistetaan myös toiselta puolelta. Säilytä säännölliset varmuuskopiot sukupuustasi Gramps XML -muodossa.

## Asennus

Lisäosa edellyttää Gramps 6.0:aa, joka käyttää Python-versiota 3.10 tai uudempaa. Se on saatavilla Gramps Desktopissa ja sen voi asentaa [tavalliseen tapaan](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Tässä ohjeessa kuvataan lisäosan uusin versio; päivitä se tarvittaessa Grampsin lisäosien hallinnan avulla.

Työpöytätietokoneessasi ja palvelimellasi on käytettävä samaa Gramps-versiota. Version muoto on `MAJOR.MINOR.PATCH`, ja arvojen `MAJOR` ja `MINOR` on oltava samat. Katso kohdasta [Ohjeen pyytäminen](../../help/help/), miten saat selville palvelimellasi käytössä olevan Gramps-version.

### Palvelinvaatimukset

Lisäosa tarkistaa kaksi palvelinta koskevaa asiaa heti yhteyden muodostamisen jälkeen, ennen kuin mitään ladataan, ja pysähtyy ilmoitukseen, jos jompikumpi ehto ei täyty:

- **Gramps Web API:n versio 3.x.** Tämä Gramps 6.0:lle tarkoitettu lisäosan versio toimii Gramps Web API:n version 3 kanssa. Vanhempi palvelin on päivitettävä; uudempaa API:n pääversiota käyttävä palvelin tarvitsee Grampsin uudemman version, ei uudempaa lisäosaa, koska jokainen Gramps-julkaisusarja vastaa yhtä API-versiota. Löydät palvelimesi version Gramps Webissä kohdasta *Asetukset ▸ Versiotiedot*.
- **Taustatehtäväjono.** Muutokset otetaan palvelimella käyttöön taustatehtävänä. Ilman tehtäväjonoa tämä suoritettaisiin synkronisesti ja aikakatkaisu tapahtuisi kaikissa todellisissa sukupuissa.

Muutosten ottamiseen käyttöön etätietokannassa tarvitset käyttäjätilin, jolla on editorin, omistajan tai ylläpitäjän rooli.

### Sisäänkirjautumisen säilyttäminen (valinnainen)

Asenna `keyring` (esimerkiksi `sudo apt install python3-keyring` tai `sudo dnf install python3-keyring`), jotta lisäosa voi pitää sinut kirjautuneena; katso kohta [Yhdistäminen](#connecting). Jos avainrengasta ei voi käyttää, lisäosa ilmoittaa siitä ja jatkaa ilman sitä – sinulta kysytään tällöin salasanaa joka kerta.

Grampsin **Snap**-paketissa järjestelmän avainrengas on eristyksen vuoksi estetty, kunnes yhdistät rajapinnan kerran. Lisäosa näyttää tämän komennon havaitessaan tilanteen:

```bash
snap connect gramps:password-manager-service
```

Monissa Gnome-työpöytäkokoonpanoissa [python keyringin virheen](https://github.com/jaraco/keyring/issues/496) vuoksi sinun on luotava asetustiedosto `~/.config/python_keyring/keyringrc.cfg`, jonka sisältö on seuraava:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Käyttö

Lisäosa on saatavilla Grampsissa kohdassa *Työkalut ▸ Sukupuun käsittely ▸ Gramps&nbsp;Web&nbsp;Sync*. Kun olet vahvistanut valintaikkunan varoituksen kumoamishistorian hylkäämisestä, synkronointi-ikkuna avautuu. Paikalliseen puuhusi tai palvelimelle ei tehdä muutoksia, ennen kuin vahvistat ne erikseen.

Ikkunan yläreunassa oleva palkki näyttää synkronoitavan sukupuun, siihen liittyvän tilin ja osoitteen sekä viimeisimmän synkronointiajankohdan. Alaosassa näytetään lisäosan ja palvelimen Web API:n versiot, mikä on hyödyllistä ongelmasta ilmoitettaessa.

### Yhdistäminen

Jos olet synkronoinut tämän sukupuun aiemmin ja säilyttänyt sisäänkirjautumisen, lisäosa muodostaa yhteyden heti avautuessaan ja siirtyy suoraan vertailuun. Muussa tapauksessa se pyytää Gramps Web -instanssisi perus-URL-osoitteen (esimerkki: `https://mygrampsweb.com/`), käyttäjänimesi ja salasanasi.

URL-osoite ja käyttäjänimi tallennetaan selväkielisenä Grampsin käyttäjähakemistoon. Jos **Pysy kirjautuneena** on valittuna, lisäosa ei tallenna salasanaasi: se luo tätä tietokonetta varten synkronointitunnuksen, jonka nimenä on ”Gramps Web Sync on” ja jota seuraa tietokoneen nimi, ja tallentaa sen järjestelmän salasanojen hallintaan. Tunnus voi ainoastaan lukea sukupuuta ja muuttaa sitä, ei tiliäsi. Voit tarkastella tunnusta ja kumota sen Gramps Webissä kohdassa *Asetukset ▸ Käyttöoikeustunnukset ▸ Työpöytäsynkronointi*, esimerkiksi kadonneen kannettavan tietokoneen tapauksessa; tämän jälkeen lisäosa pyytää salasanaasi uudelleen. Uudelleen kirjautuminen korvaa tämän tietokoneen aiemman tunnuksen. Gramps Web API:n versiota 3.23 vanhemmissa palvelimissa ei ole synkronointitunnuksia, joten niissä salasana tallennetaan sen sijaan. Kun poistat **Pysy kirjautuneena** -valinnan, kyseistä palvelinta varten tallennettu tieto poistetaan. Jos annat osoitteen, joka alkaa `http://` eikä `https://`, lisäosa varoittaa sinua kirjoittaessasi, koska salasanasi lähetettäisiin salaamattomana.

Jokainen palvelin, jonka kanssa synkronoit, tallennetaan erikseen oman viimeisimmän synkronointiajankohtansa kanssa, joten voit vaihdella kahden palvelimen välillä häiritsemättä kumpaakaan. Jokaisessa merkinnässä tallennetaan myös se paikallinen sukupuu, josta se viimeksi synkronoitiin. Lisäosa muodostaa yhteyden automaattisesti vain, jos tämä vastaa avaamaasi puuta; muussa tapauksessa se näyttää yhteystiedot ja odottaa, että painat *Yhdistä*.

Kun mitään ei kirjoiteta, käytettävissä on kaksi toimintoa:

- **Vaihda palvelinta…** yläpalkissa palauttaa yhteystietoihin, jotta voit osoittaa tämän puun eri palvelimeen. Se keskeyttää käynnissä olevan vertailun sen sijaan, että odottaisit sen valmistumista.
- **Unohda tämä palvelin** yhteyspaneelissa poistaa tallennetun osoitteen, käyttäjänimen ja synkronointitunnuksen tai salasanan sekä tiedon siitä, milloin tämä puu synkronoitiin viimeksi. Seuraavassa synkronoinnissa puita verrataan alusta alkaen. Synkronointitunnus pysyy palvelimella voimassa, kunnes kumoat sen Gramps Webissä kohdassa *Asetukset ▸ Käyttöoikeustunnukset ▸ Työpöytäsynkronointi*.

### Muutosten tarkasteleminen

Lisäosa vertaa paikallisia ja etätietokantoja ja näyttää ehdottamansa toiminnot ryhmiteltynä sen mukaan, mitä tietokantaa ne muuttavat:

```
▾ Muutetaan tällä tietokoneella (7 objektia)
    ▾ Lisätään 3 objektia
        Henkilö   John Smith        I0123
    ▾ Päivitetään 4 objektia
        …
▾ Muutetaan palvelimella (5 objektia)
    …
```

Jokaisella rivillä nimetään objekti, joten näet, keneen tai mihin muutos vaikuttaa sen sijaan, että näkisit vain Gramps-tunnuksen. Jos jotain aiotaan poistaa, luettelon yläpuolella olevassa huomautuksessa kerrotaan objektien määrä ja se, kummalta puolelta ne poistetaan.

Paina **Ota käyttöön** suorittaaksesi luettelossa kuvatut toiminnot.

Synkronointi-ikkuna ei estä muun Grampsin käyttöä, joten voit jatkaa työskentelyä luettelon ollessa avoinna. Jos muokkaat sillä välin asiaan vaikuttavaa objektia, lisäosa havaitsee sen, kun painat Ota käyttöön, pysähtyy tekemättä muutoksia ja pyytää sinua vertaamaan uudelleen.

#### Synkronointitila

Synkronointitila valitaan muutosluettelon yläpuolelta. Sen muuttaminen luo luettelon uudelleen, koska tila määrittää, mitä kustakin erosta tulee.

- **Kaksisuuntainen synkronointi** (oletus) – molempien puolten muutokset yhdistetään. Molemmissa paikoissa muokatut objektit yhdistetään.
- **Palauta palvelin tämän tietokoneen mukaiseksi** – palvelin saatetaan tämän tietokoneen mukaiseksi. Kaikki vain palvelimella tehdyt muutokset hylätään.
- **Palauta tämä tietokone palvelimen mukaiseksi** – tämä tietokone saatetaan palvelimen mukaiseksi. Kaikki vain tällä puolella tehdyt muutokset hylätään.

Ennen versiota 1.5 käytettävissä ollut **yhdistämistila** on poistettu. Se poikkesi kaksisuuntaisesta synkronoinnista vain siten, että toiselta puolelta poistettujen objektien poistamisen levittämisen sijaan ne palautettiin. Jos käytit sitä, käytä kaksisuuntaista synkronointia ja palauta varmuuskopiosta kaikki säilytettävät tiedot.

### Mediatiedostot

Mediatiedostot käsitellään osana samaa vahvistusta, ei erillisenä vaiheena. Jos tiedostoja on siirrettävä, luettelon alla oleva valintaruutu tarjoaa niiden siirtämistä:

```
[x] Siirrä myös 12 mediatiedostoa (4 ladattavaa, 8 lähetettävää)
```

Poista valinta, jos haluat synkronoida objektien muutokset koskematta tiedostoihin.

Molemmilta puolilta puuttuvat tiedostot luetellaan erikseen, koska niille ei voida tehdä mitään:

```
2 mediatiedostoa puuttuu molemmilta puolilta, eikä niitä voi siirtää.
```

Mediatiedostojen synkronoinnilla on kaksi rajoitusta:

- Jos paikallisella tiedostolla on eri tarkistussumma kuin Gramps-tietokantaan tallennetulla tiedostolla (näin voi tapahtua esimerkiksi Grampsiin lisäämisen jälkeen muokattujen Word-tiedostojen kohdalla), lähetys epäonnistuu virheilmoitukseen.
- Työkalu ei tarkista kaikkien paikallisten tiedostojen eheyttä. Jos mediatiedoston objektia varten tallennetussa polussa on tiedosto, joka poikkeaa palvelimella olevasta tiedostosta, työkalu ei havaitse sitä. Etsi virheelliset tarkistussummat sisältävät tiedostot Media Verify -lisäosalla.

### Jos synkronointi epäonnistuu

Jos synkronointi epäonnistuu kesken kaiken – esimerkiksi yhteyden katkeamisen vuoksi – lisäosa ilmoittaa, mitä se oli jo ottanut käyttöön, ja tarjoaa toimintoa **Yritä uudelleen**. Se jatkaa epäonnistuneesta vaiheesta sen sijaan, että aloittaisi alusta. Ladattu kopio etäpuusta säilytetään, joten uudelleen yrittäminen ei lataa ja vertaa sitä toista kertaa.

Virheen tekniset tiedot ovat saatavilla *Tiedot*-laajentimen takana, ja painikkeella voit kopioida ne virheraporttia varten.

## Vianmääritys

**Odottamattomat muutokset.** Jos lisäosa ehdottaa hälyttävän suurta määrää poistoja, tarkista ensin yläpalkki: siinä nimetään sen palvelimen sukupuu, johon olet kirjoittamassa. Puun synkronointi palvelimella olevan *eri* puun kanssa aiheuttaa juuri tämän oireen.

Muuten odottamattomat erot voivat johtua jommankumman tietokannan epäjohdonmukaisuuksista tai tietokoneesi ja palvelimesi eri aikaan olevista kelloista. Tarkista, että molemmat kellot on asetettu oikein (aikavyöhykkeellä ei ole merkitystä, koska työkalu käyttää Unix-aikaleimoja), ja suorita paikalliselle tietokannallesi tarkistus- ja korjaustyökalu. Viimeisenä keinona vie paikallinen tietokantasi Gramps XML -muotoon ja tuo se uuteen, tyhjään tietokantaan. Tämä on häviötön toimenpide, mutta se varmistaa, että kaikki tiedot tallennetaan yhdenmukaisesti.

**Mediatiedostovirheet.** Lähetyksen epäonnistuminen johtuu usein levyllä olevan tiedoston tarkistussumman ja paikalliseen Gramps-tietokantaan tallennetun tarkistussumman välisestä ristiriidasta. Näin tapahtuu muokattaville tiedostoille, kuten Grampsin ulkopuolella muokatuille toimistoasiakirjoille. Korjaa tarkistussummat Gramps Media Verify -lisäosalla.

**Käyttöoikeusvirheet.** Tarkista Gramps Web -käyttäjätilisi rooli: vain editorit, omistajat ja ylläpitäjät voivat ottaa muutoksia käyttöön etätietokannassa.

### Ohjeen pyytäminen

Jos mikään edellä mainittu ei auta, pyydä yhteisöltä apua julkaisemalla viesti [Gramps-foorumin Gramps Web -kategoriassa](https://gramps.discourse.group/c/gramps-web/28). Ilmoita seuraavat tiedot:

- Gramps Web Sync -lisäosan versio, joka näkyy synkronointi-ikkunan alaosassa palvelimen Web API -version vieressä (ja käytäthän uusinta julkaistua versiota)
- käyttämäsi Gramps Desktopin versio
- Gramps Webin versiotiedot, jotka löytyvät kohdasta *Asetukset ▸ Versiotiedot*
- mahdolliset Gramps Web -asennustasi koskevat tiedot (itse ylläpidetty, Grampshub, ...)
- Gramps Web -palvelimesi lokien tuloste, jos sinulla on pääsy niihin (Dockeria käytettäessä: `docker compose logs --tail 100 grampsweb` ja `docker compose logs --tail 100 grampsweb-celery`)

Jos sinua pyydetään toimittamaan virheenkorjausloki, käynnistä Gramps [komentoriviltä](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) virheenkorjauslokien ollessa käytössä ja toista ongelma:

```bash
gramps --debug grampswebsync
```

## Taustaa: miten lisäosa toimii

Lisäosan tarkoitus on pitää paikallinen Gramps-tietokanta synkronoituna etäisen Gramps Web -tietokannan kanssa, jolloin sekä paikalliset että etämuutokset ovat mahdollisia (yhteismuokkaus).

Se **ei sovellu**

- synkronointiin tietokannan kanssa, joka ei ole paikallisen tietokannan suora johdannainen (joka on aloitettu tietokannan kopiosta tai Gramps XML -viennistä/tuonnista),
- kahden tietokannan yhdistämiseen, jos molemmilla puolilla on suuri määrä muutoksia, jotka vaativat manuaalista huomiota yhdistämisen aikana. Käytä tähän erinomaista [Import Merge Tool -työkalua](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool).

Toimintaperiaatteet ovat yksinkertaiset:

- Se vertaa paikallisia ja etätietokantoja.
- Jos eroja on, se tarkistaa viimeisimmän samanlaisen objektin aikaleiman; kutsutaan sitä nimellä **t**.
- Jos yhdessä tietokannassa on objekti, joka on muuttunut myöhemmin kuin **t**, mutta jota ei ole toisessa tietokannassa, se synkronoidaan molempiin (oletetaan uusi objekti).
- Jos objekti, joka muuttui viimeksi ennen aikaa **t**, puuttuu toisesta tietokannasta, se poistetaan molemmista (oletetaan poistettu objekti).
- Jos objekti on erilainen, mutta se on muuttunut ajan **t** jälkeen vain toisessa tietokannassa, se synkronoidaan toiseen tietokantaan (oletetaan muokattu objekti).
- Jos objekti on erilainen, mutta se on muuttunut ajan **t** jälkeen molemmissa tietokannoissa, ne yhdistetään (oletetaan ristiriitainen muutos).

Viimeisimmän onnistuneen synkronoinnin ajankohta tallennetaan myös erikseen jokaista palvelinta varten, ja sitä käytetään arvona **t**, jos se on uudempi kuin viimeisin samanlainen objekti.

Tämä algoritmi on yksinkertainen ja luotettava, koska se ei edellytä synkronointihistorian seuraamista. Se toimii kuitenkin parhaiten, kun *synkronoit usein*.
