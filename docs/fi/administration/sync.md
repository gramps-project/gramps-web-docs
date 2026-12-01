---
title: Gramps Webin ja Gramps Desktopin synkronointi
---

*Gramps Web Sync* on Grampsin lisäosa, joka synkronoi työpöytätietokoneesi Gramps-tietokannan Gramps Webin kanssa, mukaan lukien mediatiedostot. Kummassakin paikassa tehdyt muutokset siirretään toiseen, joten voit työskennellä paikallisesti ja verkossa saman sukupuun parissa.

Kuten mikään synkronointityökalu, tämä ei ole varmuuskopio: jos poistat jotain toiselta puolelta, se poistetaan myös toiselta puolelta. Säilytä sukupuustasi säännölliset varmuuskopiot Gramps XML -muodossa.

## Asennus

Lisäosa edellyttää Gramps 6.0:aa, joka käyttää Pythonin versiota 3.10 tai uudempaa. Se on saatavilla Gramps Desktopissa, ja sen voi asentaa [tavalliseen tapaan](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps). Tässä dokumentaatiossa kuvataan lisäosan uusin versio; päivitä se tarvittaessa Grampsin lisäosien hallinnan avulla.

Työpöytäsi ja palvelimesi on suoritettava samaa Gramps-versiota. Version muoto on `MAJOR.MINOR.PATCH`, ja osien `MAJOR` ja `MINOR` on täsmättävä. Katso kohdasta [Ohjeiden pyytäminen](../../help/help/), miten saat selville palvelimellasi käytössä olevan Gramps-version.

### Palvelinvaatimukset

Lisäosa tarkistaa palvelimestasi kaksi asiaa heti yhteyden muodostamisen jälkeen, ennen kuin mitään ladataan, ja lopettaa sekä näyttää viestin, jos jompikumpi vaatimus ei täyty:

- **Gramps Web API:n versio 3.x.** Tämä Gramps 6.0:lle tarkoitettu lisäosan versio toimii Gramps Web API:n version 3 kanssa. Vanhempi palvelin on päivitettävä; *uudempaa* API:n pääversiota käyttävä palvelin tarvitsee uudemman Gramps-version, ei uudempaa lisäosaa, koska kukin Gramps-julkaisu käyttää vastaavaa API-versiota. Voit tarkistaa palvelimesi version Gramps Webissä kohdasta *Asetukset ▸ Versiotiedot*.
- **Taustatehtäväjono.** Muutokset otetaan palvelimella käyttöön taustatehtävänä. Ilman tehtäväjonoa toiminto suoritettaisiin synkronisesti ja aikakatkaistuisi kaikissa todellisissa sukupuissa.

Etätietokannan muutosten käyttöönottoon tarvitset käyttäjätilin, jolla on editorin, omistajan tai ylläpitäjän rooli.

### Sisäänkirjautuneena pysyminen (valinnainen)

Asenna `keyring` (esimerkiksi `sudo apt install python3-keyring` tai `sudo dnf install python3-keyring`), jotta lisäosa voi pitää sinut sisäänkirjautuneena. Katso [Yhteyden muodostaminen](#connecting). Jos avainrengasta ei voi käyttää, lisäosa ilmoittaa siitä ja jatkaa ilman sitä – sinulta pyydetään yksinkertaisesti salasanaa joka kerta.

Grampsin **Snap**-paketissa järjestelmän avainrengas on eristyksen vuoksi estetty, kunnes yhdistät liittymän kerran. Lisäosa näyttää tämän komennon havaitessaan tilanteen:

```bash
snap connect gramps:password-manager-service
```

Monissa Gnome-työpöytäkokoonpanoissa [python keyring -kirjaston virheen](https://github.com/jaraco/keyring/issues/496) vuoksi sinun on luotava asetustiedosto `~/.config/python_keyring/keyringrc.cfg`, jonka sisältö on seuraava:

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## Käyttö

Lisäosa on saatavilla Grampsissa kohdassa *Työkalut ▸ Sukupuun käsittely ▸ Gramps&nbsp;Web&nbsp;Sync*. Kun olet vahvistanut valintaikkunan varoituksen kumoamishistorian hylkäämisestä, synkronointi-ikkuna avautuu. Paikalliseen puuhusi tai palvelimeen ei tehdä muutoksia, ennen kuin vahvistat ne nimenomaisesti.

Ikkunan yläreunassa oleva palkki näyttää synkronoitavan sukupuun nimen, siihen liittyvän tilin ja osoitteen sekä viimeisimmän synkronoinnin ajankohdan. Alareunassa näytetään lisäosan ja palvelimen Web API:n versiot, mikä on hyödyllistä ongelmasta ilmoitettaessa.

### Yhteyden muodostaminen

Jos olet synkronoinut tämän sukupuun aiemmin ja pysynyt sisäänkirjautuneena, lisäosa muodostaa yhteyden heti avautuessaan ja siirtyy suoraan vertailuun. Muussa tapauksessa se pyytää Gramps Web -instanssisi perus-URL-osoitetta (esimerkki: `https://mygrampsweb.com/`), käyttäjänimeäsi ja salasanaasi.

URL-osoite ja käyttäjänimi tallennetaan selväkielisinä Grampsin käyttäjähakemistoon. Jos jätät kohdan **Pysy sisäänkirjautuneena** valituksi, lisäosa ei tallenna salasanaasi: se luo tätä tietokonetta varten synkronointitunnisteen, jonka nimenä on ”Gramps Web Sync on” ja tietokoneen nimi, ja tallentaa sen järjestelmän salasananhallintaan. Tunnisteella voi vain lukea sukupuuta ja muuttaa sitä, ei tiliäsi. Voit tarkastella ja peruuttaa sen Gramps Webissä kohdassa *Asetukset ▸ Käyttötunnisteet ▸ Työpöytäsynkronointi*, esimerkiksi kadonneen kannettavan tietokoneen tapauksessa; tämän jälkeen lisäosa pyytää salasanaasi uudelleen. Uudelleen sisäänkirjautuminen korvaa tämän tietokoneen aiemman tunnisteen. Gramps Web API:n versiota 3.23 vanhemmat palvelimet eivät tue synkronointitunnisteita, joten niissä salasana tallennetaan sen sijaan. Kohdan **Pysy sisäänkirjautuneena** valinnan poistaminen poistaa kyseistä palvelinta varten tallennetut tiedot. Jos annat `http://`-alkuisen osoitteen `https://`-osoitteen sijaan, lisäosa varoittaa sinua kirjoittamisen aikana, koska salasanasi lähetettäisiin salaamattomana.

Jokainen palvelin, jonka kanssa synkronoit, tallennetaan erikseen yhdessä sitä koskevan viimeisimmän synkronoinnin ajankohdan kanssa, joten voit vaihdella kahden palvelimen välillä häiritsemättä kumpaakaan. Kussakin tietueessa tallennetaan myös se, mistä paikallisesta sukupuusta viimeksi synkronoitiin. Lisäosa muodostaa yhteyden automaattisesti vain, jos tämä vastaa avaamaasi puuta; muussa tapauksessa se näyttää yhteystiedot ja odottaa, että painat *Yhdistä*.

Kun mitään ei kirjoiteta, käytettävissä on kaksi toimintoa:

- **Vaihda palvelinta…** yläpalkissa palaa yhteystietoihin, jotta voit osoittaa tämän puun toiseen palvelimeen. Se keskeyttää käynnissä olevan vertailun sen sijaan, että odottaisit sen valmistumista.
- **Unohda tämä palvelin** yhteyspaneelissa poistaa tallennetun osoitteen, käyttäjänimen ja synkronointitunnisteen tai salasanan sekä tiedon siitä, milloin tämä puu viimeksi synkronoitiin. Seuraavassa synkronoinnissa puita verrataan alusta alkaen. Synkronointitunniste pysyy palvelimella voimassa, kunnes peruutat sen Gramps Webissä kohdassa *Asetukset ▸ Käyttötunnisteet ▸ Työpöytäsynkronointi*.

### Muutosten tarkastelu

Lisäosa vertaa paikallisia ja etätietokantoja ja näyttää ehdottamansa toimet ryhmiteltynä sen mukaan, kumpaa tietokantaa ne muuttavat:

```
▾ Muutetaan tällä tietokoneella (7 kohdetta)
    ▾ Lisätään 3 kohdetta
        Henkilö   John Smith        I0123
    ▾ Päivitetään 4 kohdetta
        …
▾ Muutetaan palvelimella (5 kohdetta)
    …
```

Kullakin rivillä nimetään kohde, joten näet, keneen tai mihin muutos vaikuttaa, etkä ainoastaan Gramps-tunnistetta. Jos jotain poistetaan, luettelon yläpuolella olevassa huomautuksessa ilmoitetaan kohteiden määrä ja se, kummalla puolella ne ovat.

Suorita luettelon kuvaamat toimet painamalla **Ota käyttöön**.

Synkronointi-ikkuna ei estä muun Grampsin käyttöä, joten voit jatkaa työskentelyä luettelon ollessa avoinna. Jos muokkaat sillä välin kohdetta, johon muutos vaikuttaa, lisäosa huomaa sen, kun painat Ota käyttöön, lopettaa muuttamatta mitään ja pyytää sinua vertaamaan uudelleen.

#### Synkronointitila

Synkronointitila valitaan muutosluettelon yläpuolelta. Sen muuttaminen muodostaa luettelon uudelleen, koska tila määrittää, mitä kustakin erosta tulee.

- **Kaksisuuntainen synkronointi** (oletus) – kummankin puolen muutokset yhdistetään. Molemmissa paikoissa muokatut kohteet yhdistetään.
- **Palauta palvelin vastaamaan tätä tietokonetta** – palvelin saatetaan vastaamaan tätä tietokonetta. Kaikki vain palvelimella tehdyt muutokset hylätään.
- **Palauta tämä tietokone vastaamaan palvelinta** – tämä tietokone saatetaan vastaamaan palvelinta. Kaikki vain täällä tehdyt muutokset hylätään.

Ennen versiota 1.5 käytettävissä ollut **yhdistämistila** on poistettu. Se poikkesi kaksisuuntaisesta synkronoinnista vain siten, että se palautti toiselta puolelta poistetut kohteet poistamisen levittämisen sijaan. Jos luotit tähän tilaan, käytä kaksisuuntaista synkronointia ja palauta varmuuskopiosta kaikki säilytettävät kohteet.

### Mediatiedostot

Mediatiedostot käsitellään osana samaa vahvistusta, ei erillisenä vaiheena. Jos tiedostoja on siirrettävä, luettelon alla oleva valintaruutu tarjoaa niiden siirtämistä:

```
[x] Siirrä myös 12 mediatiedostoa (4 ladattavaa, 8 lähetettävää)
```

Poista valinta, jos haluat synkronoida kohteiden muutokset koskematta tiedostoihin.

Tiedostot, jotka puuttuvat *molemmilta* puolilta, luetellaan erikseen, koska niille ei voida tehdä mitään:

```
2 mediatiedostoa puuttuu molemmilta puolilta, eikä niitä voi siirtää.
```

Mediatiedostojen synkronoinnilla on kaksi rajoitusta:

- Jos paikallisen tiedoston tarkistussumma poikkeaa Gramps-tietokantaan tallennetusta tarkistussummasta (näin voi tapahtua esimerkiksi, jos Grampsiin lisäämisen jälkeen muokataan Word-tiedostoja), lähetys epäonnistuu virheilmoitukseen.
- Työkalu ei tarkista kaikkien paikallisten tiedostojen eheyttä. Jos mediatietueelle tallennetussa polussa on tiedosto, joka poikkeaa palvelimella olevasta tiedostosta, työkalu ei havaitse sitä. Etsi virheelliset tarkistussummat sisältävät tiedostot Media Verify Addon -lisäosalla.

### Jos synkronointi epäonnistuu

Jos synkronointi epäonnistuu kesken kaiken – esimerkiksi yhteyden katketessa – lisäosa ilmoittaa, mitä se ehti ottaa käyttöön, ja tarjoaa vaihtoehtoa **Yritä uudelleen**. Tämä jatkaa epäonnistuneesta vaiheesta sen sijaan, että aloittaisi alusta. Ladattu etäpuun kopio säilytetään, joten uudelleen yrittäminen ei lataa sitä eikä vertaile sitä toista kertaa.

Epäonnistumisen tekniset tiedot ovat saatavilla *Tiedot*-laajentimen takana, ja painikkeella voit kopioida ne virheraporttia varten.

## Vianmääritys

**Odottamattomat muutokset.** Jos lisäosa ehdottaa hälyttävän suurta määrää poistoja, tarkista ensin yläpalkki: siinä ilmoitetaan palvelimella oleva sukupuu, johon olet kirjoittamassa. Puun synkronointi palvelimen kanssa, jolla on *eri* puu, aiheuttaa juuri tämän oireen.

Muussa tapauksessa odottamattomat erot voivat johtua jommankumman tietokannan epäjohdonmukaisuuksista tai tietokoneesi ja palvelimesi epätahdissa olevista kelloista. Tarkista, että molemmat kellot on asetettu oikein (aikavyöhykkeellä ei ole merkitystä, koska työkalu käyttää Unix-aikaleimoja), ja suorita paikallisen tietokannan tarkistus- ja korjaustyökalu. Viimeisenä keinona vie paikallinen tietokantasi Gramps XML -muotoon ja tuo se uuteen, tyhjään tietokantaan. Tämä on häviötön toiminto, mutta se varmistaa, että kaikki tiedot tallennetaan yhdenmukaisesti.

**Mediatiedostovirheet.** Epäonnistunut lähetys johtuu usein levyllä olevan tiedoston tarkistussumman ja paikalliseen Gramps-tietokantaan tallennetun tarkistussumman välisestä ristiriidasta. Näin tapahtuu muokattavien tiedostojen, kuten Grampsin ulkopuolella muokattujen toimistoasiakirjojen, yhteydessä. Korjaa tarkistussummat Gramps Media Verify Addon -lisäosalla.

**Käyttöoikeusvirheet.** Tarkista Gramps Web -käyttäjätilisi rooli: vain editorit, omistajat ja ylläpitäjät voivat ottaa etätietokannan muutoksia käyttöön.

### Ohjeiden pyytäminen

Jos mikään edellä mainittu ei auta, pyydä yhteisöltä apua lähettämällä viesti [Gramps-foorumin Gramps Web -kategoriaan](https://gramps.discourse.group/c/gramps-web/28). Ilmoita seuraavat tiedot:

- Gramps Web Sync -lisäosan versio, joka näkyy synkronointi-ikkunan alareunassa palvelimen Web API -version vieressä (käytä uusinta julkaistua versiota)
- käyttämäsi Gramps Desktopin versio
- Gramps Webin versiotiedot, jotka löytyvät kohdasta *Asetukset ▸ Versiotiedot*
- kaikki Gramps Web -asennustasi koskevat tiedot (itse ylläpidetty, Grampshub, ...)
- Gramps Web -palvelinlokiesi tuloste, jos sinulla on pääsy niihin (Dockeria käytettäessä: `docker compose logs --tail 100 grampsweb` ja `docker compose logs --tail 100 grampsweb-celery`)

Jos sinua pyydetään toimittamaan virheenkorjausloki, käynnistä Gramps [komentoriviltä](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line) virheenkorjauslokitus käytössä ja toista ongelma:

```bash
gramps --debug grampswebsync
```

## Taustaa: miten lisäosa toimii

Lisäosa on tarkoitettu pitämään paikallinen Gramps-tietokanta synkronoituna etäisen Gramps Web -tietokannan kanssa sallien sekä paikalliset että etämuutokset (yhteismuokkauksen).

Se **ei sovellu**

- synkronointiin sellaisen tietokannan kanssa, joka ei ole paikallisen tietokannan suora johdannainen (aloitettu tietokantakopiosta tai Gramps XML -viennistä/tuonnista),
- kahden tietokannan yhdistämiseen, jos kummassakin on paljon manuaalista huomiota vaativia muutoksia. Käytä tähän tarkoitukseen erinomaista [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool) -työkalua.

Toimintaperiaatteet ovat yksinkertaiset:

- Se vertaa paikallista ja etätietokantaa.
- Jos eroja on, se tarkistaa viimeisimmän samanlaisen kohteen aikaleiman; kutsutaan sitä nimellä **t**.
- Jos yhdessä tietokannassa on kohde, joka on muuttunut myöhemmin kuin **t**, mutta toisessa sitä ei ole, se synkronoidaan molempiin (oletetaan uudeksi kohteeksi).
- Jos toisesta tietokannasta puuttuu kohde, joka muuttui viimeksi ennen aikaa **t**, se poistetaan molemmista (oletetaan poistetuksi kohteeksi).
- Jos kohde on erilainen mutta muuttui ajan **t** jälkeen vain yhdessä tietokannassa, se synkronoidaan toiseen (oletetaan muokatuksi kohteeksi).
- Jos kohde on erilainen mutta muuttui ajan **t** jälkeen molemmissa tietokannoissa, ne yhdistetään (oletetaan ristiriitaiseksi muokkaukseksi).

Myös viimeisimmän onnistuneen synkronoinnin ajankohta tallennetaan erikseen kullekin palvelimelle, ja sitä käytetään arvona **t**, jos se on uudempi kuin viimeisimmän samanlaisen kohteen ajankohta.

Tämä algoritmi on yksinkertainen ja vankka, koska se ei edellytä synkronointihistorian seurantaa. Se toimii kuitenkin parhaiten, kun *synkronoit usein*.
