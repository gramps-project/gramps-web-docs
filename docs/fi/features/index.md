---
title: Ominaisuudet
description: 'Gramps Webin ominaisuuksien yleiskatsaus: interaktiiviset sukupuu- ja sukukaaviot, kartat, aikajana, tekoälyavustaja, DNA-työkalut, yhteistyö, raportit ja tietojen vienti.'
---

Gramps Web on yhteistyöhön tarkoitettu sukututkimuksen verkkosovellus. Se perustuu [Grampsiin](https://gramps-project.org/), avoimen lähdekoodin sukututkimusohjelmaan, ja käyttää samoja tietoja. Voit käyttää sitä omalla palvelimellasi tai palveluntarjoajan kautta.

<a class="gw-button gw-button--primary" href="#demo">Kokeile demoa</a> <a class="gw-button" href="../install_setup/setup/">Aloita</a>

## Tutki sukupuutasi
<img src="/features/screenshots/fan.png" alt="Viuhkakaavio, joka näyttää esi-isien seitsemän sukupolvea" width="400" class="align-right" />

### Interaktiiviset sukupuukaaviot

Navigoi sukupuussasi esi-isäpuuna, jälkeläispuuna, tiimalasikaaviona, sukulaisuussuhdekaaviona, viuhkakaaviona tai elinaikoina yhteisellä aika-akselilla korkealaatuisten interaktiivisten grafiikoiden avulla ja määritä sukupolvien määrä.

Kun viet hiiren kenen tahansa henkilön päälle, näet esikatselukortin hänen tärkeimmistä tiedoistaan ja voit siirtyä suoraan kaaviosta täydelle tietosivulle.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Sukutapahtumien aikajana 1940-luvun ja 1970-luvun välillä" width="400" class="align-left" />

### Kronologinen aikajana

Näe kaikki sukupuusi tapahtumat vaakasuoralla, zoomattavalla aikajanalla. Vieritä ja zoomaa vuosisatojen läpi ja suodata sitten yhteen henkilöön – tai kaikkiin hänen esi-isiinsä tai jälkeläisiinsä – tai kaikkeen yhdessä paikassa tapahtuneeseen.

Katso [Aikajana](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Lontoon kartta, jossa paikka on valittuna ja sen valokuva ja tapahtumat näkyvät" width="400" class="align-right" />

### Interaktiivinen kartta

Näytä kaikki sukupuusi paikat interaktiivisella, haettavalla kartalla. Etsi uusia paikkoja suoraan OpenStreetMapista paikkaa luodessasi, merkitse tietokantasi henkilöt kartalle, seuraa yhden henkilön elämää yhdistämällä hänen tapahtumansa viivoilla kartalla tai näe, mihin perheesi tapahtumat keskittyvät lämpökartalla.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="Lontoo OpenHistoricalMap-tasolla, aikaliukusäätimen ollessa kohdassa 1707" width="400" class="align-left" />

### Historialliset kartat

Muunna Grampsiin mediaobjektina tallennettu historiallinen kartta mukautetuksi karttatasoksi.

Voit myös vaihtaa [OpenHistoricalMap](https://www.openhistoricalmap.org/)-projektin historiallisiin vektorikarttoihin. Vieritä aikaliukusäätimellä sukututkimuksesi paikkojen kehityksen läpi ja näytä paikat, joissa esi-isäsi asuivat tai joissa tapahtumia tapahtui.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Hakutulokset haulle "Albert" henkilöiden, tapahtumien ja median joukosta" width="400" class="align-right" />

### Löydä mitä tahansa

Kokotekstihaku kattaa kaikki Gramps-objektityypit, tekstimuistiinpanojen sisältö mukaan lukien, ja tukee jokerimerkkejä sekä loogisia operaattoreita.

Tarkkoja kyselyjä varten objektilistanäkymät tarjoavat edistyneen suodatustilan, joka perustuu [Gramps Object Query Language](../user-guide/goql/)-kieleen, sekä tekstin, tunnisteen ja yksityisyyden mukaiset pikasuodattimet.

Minkä tahansa henkilön sivulta [Ulkoinen haku](../user-guide/external-search/) avaa valmiiksi täytetyn haun FamilySearchissa, Ancestryssä, CompGenissä ja muilla sivustoilla – ja voit lisätä omia sivustojasi.

<div style="clear:both;"></div>

## Rakenna ja tutki
<img src="/features/screenshots/tree-edit.png" alt="Esi-isäpuu muokkaustilassa ja perheenjäsenen lisäämiseen tarkoitettu valintaikkuna" width="400" class="align-left" />

### Rakenna puusi suoraan kaaviossa

Vaihda puunäkymä muokkaustilaan ja kasvata sukupuutasi poistumatta kaaviosta. Jokainen henkilökortti saa **+**-painikkeen isän, äidin, lapsen tai puolison lisäämiseen – voit joko linkittää tietokannassasi jo olevan henkilön tai luoda uuden henkilön saman tien. Jokainen muutos tallennetaan heti.

Katso [Sukupuun muokkaaminen](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="Tekoälyavustaja lukee syntymätodistusta ja ehdottaa uusia tietueita" width="400" class="align-right" />

### Integroitu tekoälyavustaja

Esitä sukupuustasi kysymyksiä omalla kielelläsi ja saa vastauksia tietojesi perusteella.

Avustaja ei vain hae tietoja: se kysyy tietoja suoraan tietokannastasi työkalujen avulla, suodattaa henkilöitä, tapahtumia, perheitä ja paikkoja sekä laskee henkilöiden välisiä suhteita. Voit seurata, mitä työkaluja se käyttää vastausta muodostaessaan, ja pidemmät kysymykset suoritetaan taustatehtävinä, joten voit siirtyä muualle ja palata myöhemmin.

Avustaja on valinnainen, ja palvelimen ylläpitäjän on [määritettävä se](../install_setup/chat/) tekoälymallin tarjoajan kanssa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Kromosomiselaimessa näkyvät yhdentoista osuman yhteiset DNA-segmentit" width="400" class="align-left" />

### DNA-osumat, kromosomiselaimen ja Y-DNA

Lataa DNA-testauspalveluntarjoajaltasi saamasi DNA-osumatiedot, tallenna ne sukupuusi yhteyteen ja tarkastele osumiasi interaktiivisessa kromosomiselaimessa.

Raakaa Y-kromosomin SNP-dataa voidaan käyttää henkilön todennäköisimmän [Y-DNA-haploryhmän](../user-guide/y-dna/) määrittämiseen sekä hänen isälinjansa esi-isien näyttämiseen ihmisen Y-kromosomipuussa ajoitusarvioineen. Analyysi suoritetaan kokonaan omalla palvelimellasi – tietoja ei lähetetä kolmansille osapuolille.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Maalaus, jossa kaksi henkilöä on merkitty ja muiden havaitut kasvot rajattu" width="400" class="align-right" />

### Merkitse henkilöt valokuviin automaattisen kasvojentunnistuksen avulla

Tunnista esi-isäsi vanhoista perhevalokuvista yhdessä sukulaistesi kanssa. Kasvot tunnistetaan automaattisesti, joten henkilön merkitseminen vaatii kaksi napsautusta.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Tutkimustehtävien luettelo, jossa näkyvät tila, tärkeys ja tunnisteet" width="400" class="align-left" />

### Integroitu tehtävienhallintasovellus

Gramps Web sisältää integroidun tehtävienhallintasovelluksen sukututkimuksesi järjestämiseen ja suunnitteluun. Tarkastele tehtäviäsi luettelona tai tauluna, määritä kullekin tila, tärkeys ja tunnisteet, dokumentoi edistymisesi monipuolisessa tekstikuvauksessa ja liitä mukaan keräämäsi media.

Tehtävät tallennetaan lähteinä Gramps-tietokantaan, joten ne ovat osa sukututkimustietojasi ja niitä voi käyttää ja muokata myös Gramps Desktopissa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Blogikirjoitus perhevalokuvassa olevien henkilöiden tunnistamisesta" width="400" class="align-right" />

### Sukututkimusblogi mukana

Tiivistä tutkimuksesi blogitarinoiksi kuvien kera ja jaa ne sukulaistesi kanssa. Erillinen editori tekee uuden kirjoituksen laatimisesta helppoa. Kaikki tiedot tallennetaan Gramps-tietokantaan.

<div style="clear:both;"></div>

## Työskentele yhdessä
<img src="/features/screenshots/list.png" alt="Sukupuun henkilöiden luettelo" width="400" class="align-left" />

### Yksityisyystasot ja käyttäjien käyttöoikeudet

Voit [merkitä tietueet yksityisiksi](../user-guide/privacy/) – aina yksittäiseen nimeen, tapahtumalinkkiin tai DNA-osumaan asti – ja hallita, ketkä käyttäjät saavat tarkastella yksityisiä tietueita. Yksityiset tietueet suodatetaan tietokantatasolla parhaan mahdollisen turvallisuuden varmistamiseksi. Lisäksi voit hallita, mitä käyttäjät voivat lisätä ja muokata.

Käyttäjät voivat kirjautua salasanalla tai ulkoisen identiteetintarjoajan kautta käyttämällä [OpenID Connectia](../install_setup/oidc/) – Google ja Microsoft ovat käytettävissä suoraan, minkä lisäksi voit käyttää mukautettuja tarjoajia, kuten Keycloakia, Authentikia ja Autheliaa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Muutoshistoria, joka näyttää henkilötietueessa muutetut kentät" width="400" class="align-right" />

### Täydellinen muutoshistoria – kumoamisella

Jokainen sukupuusi muokkaus tallennetaan. Selaa täydellistä historiaa tapahtumaryhmittäin, tarkastele yksittäisiä muutoksia nähdäksesi tarkalleen, mitkä kentät lisättiin, poistettiin tai joita muokattiin, ja kumoa tapahtuma, jos se osoittautuu virheeksi. Jokaisella objektisivulla on myös oma muutoshistoriavälilehti, josta näet, kuka objektia muutti ja milloin.

Katso [Muutoshistoria](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Gramps Desktopin Työkalut-valikko, jossa näkyy Gramps Web Sync -merkintä" width="300" class="align-left" />

### Täysi integraatio Gramps Desktopin kanssa

Gramps Web käyttää samaa tietomallia ja tietokantaa kuin [Gramps Desktop](https://gramps-project.org/). Voit selata ja muokata kaikkia samoja [tietuetyyppejä](https://gramps-project.org/wiki/index.php/Gramps_Data_Model): henkilöitä, perheitä, tapahtumia, paikkoja, arkistoja, lähteitä, lähdeviitteitä, mediaobjekteja ja muistiinpanoja.

Gramps Desktopin [Gramps Web Sync -lisäosan](../administration/sync/) avulla voit synkronoida tietosi molempiin suuntiin, joten voit työskennellä rinnakkain Gramps Desktopissa ja Gramps Webissä.

<div style="clear:both;"></div>

## Raportit ja tietojen vienti
<img src="/features/screenshots/report.png" alt="PDF-muodossa luotu esi-isäraportti" width="400" class="align-right" />

### Luo tulostettavia raportteja

Gramps Web perustuu samaan ytimeen kuin Gramps Desktop, joten voit luoda selaimesta lähes kaikki ne [raportit](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports), joita työpöytäsovellus tukee, kuten sukulaisuussuhdekaavioita tai kirjamuotoisia raportteja PDF-tiedostoina.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Vientisivu, jossa näkyy käytettävissä olevien tiedostomuotojen luettelo" width="300" class="align-left" />

### Ei toimittajalukkoa – tietojen tuonti ja vienti

Tuo tietoja eri muodoissa, kuten Gramps XML- ja GEDCOM-muodoissa, ja lataa kaikki tietosi milloin tahansa – sukupuudata, mediatiedostot ja käyttäjätilit – varmuuskopiointia tai toiselle palvelimelle siirtämistä varten.

Tuonnit voi esikatsella kokeiluna ennen kuin mitään kirjoitetaan, ja täydellisen varmuuskopion voi palauttaa takaisin puuhun.

<div style="clear:both;"></div>

## Käytä missä tahansa
<img src="/features/screenshots/mobile.png" alt="Sama henkilösivu työpöytätietokoneella ja puhelimessa" width="400" class="align-right" />

### Toimii kaikilla laitteilla

Käytä Gramps Webiä millä tahansa laitteella, jossa on verkkoselain: lataa valokuvia, luo tai muokkaa tietueita tai näytä sukupuusi sukulaisille seuraavassa sukujuhlassa.

Gramps Web on progressiivinen verkkosovellus: asenna se aloitusnäyttöön tai työpöydälle, niin se toimii natiivisovelluksen tavoin. Työpöydällä [pikanäppäimet](../user-guide/shortcuts/) vievät sinut kaikkialle muutamalla näppäimenpainalluksella – paina `?`, niin näet ne kaikki.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Kielenvalintavalikko" width="300" class="align-left" />

### Täysin kansainvälistetty

Käytä käyttöliittymää millä tahansa yli 50 kielestä, jotka Gramps-yhteisö on kääntänyt.

<div style="clear:both;"></div>

## Ja paljon muuta

- **Ilmoitukset ja taustatehtävät** – tuonnit, viennit, raportit ja hakemistojen uudelleenluonnit suoritetaan taustalla, ja edistyminen sekä virheet kerätään yhteen paikkaan
- **Tunnisteet, kirjanmerkit ja historia** – järjestä objektit värikoodatuilla tunnisteilla ja palaa siihen, mitä olit tekemässä
- **Massamuokkaus** – valitse luettelonäkymissä useita objekteja ja poista ne kerralla tai yhdistä päällekkäiset objektit
- **Mukautettavat luettelonäkymät** – valitse näytettävät sarakkeet ja suodata tekstin, tunnisteen tai yksityisyyden perusteella
- **Tekstintunnistus (OCR)** – poimi tekstiä mediagalleriasi skannatuista asiakirjoista
- **Tietojen tarkistus** – tarkista puustasi epäuskottavat päivämäärät ja muut tieto-ongelmat
- **Kalenterit** – syötä päivämääriä gregoriaanisen, juliaanisen, heprealaisen, Ranskan vallankumouskalenterin, persialaisen, islamilaisen tai ruotsalaisen kalenterin mukaan
- **Tee siitä omasi** – anna sivustollesi oma nimi, teeman värit sekä aloitussivun teksti ja kuva

## Demo

Kirjaudu demoon käyttämällä jotakin seuraavista käyttäjätunnus- ja salasanapareista. Kukin niistä edustaa yhtä Gramps Webin käyttäjärooleista.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Demo palautetaan alkutilaan kahden tunnin välein, joten kaikki tekemäsi muutokset ovat väliaikaisia.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Siirry demon kirjautumiseen</a>

### Kiitokset

DigitalOcean tukee demoa ystävällisesti.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOceanin suosittelumerkki" /></a>
