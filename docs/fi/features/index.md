---
title: Ominaisuudet
description: 'Gramps Webin ominaisuuksien yleiskatsaus: interaktiiviset sukupuu- ja sukutaulukaaviot, kartat, aikajana, tekoälyavustaja, DNA-työkalut, yhteistyö, raportit ja tietojen vienti.'
---

Gramps Web on verkkosovellus sukututkimukseen ja yhteistyöhön. Se perustuu [Grampsiin](https://gramps-project.org/), avoimen lähdekoodin sukututkimusohjelmaan, ja käyttää samoja tietoja. Voit käyttää sitä omalla palvelimellasi tai hosting-palveluntarjoajan kautta.

<a class="gw-button gw-button--primary" href="#demo">Kokeile demoa</a> <a class="gw-button" href="../install_setup/setup/">Aloita käyttö</a>

## Tutki sukupuusi
<img src="/features/screenshots/fan.png" alt="Viuhkakaavio, jossa näkyy seitsemän sukupolvea esivanhempia" width="400" class="align-right" />

### Interaktiiviset sukupuukaaviot

Voit tarkastella sukupuuta esivanhempipuuna, jälkeläispuuna, tiimalasukaaviona, sukulaisuussuhdekaaviona tai viuhkakaaviona korkealaatuisen interaktiivisen grafiikan avulla ja määrittää sukupolvien määrän.

Kun viet hiiren osoittimen henkilön päälle, näet esikatselukortin hänen tärkeimmistä tiedoistaan ja voit siirtyä suoraan kaaviosta täydelle tietosivulle.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Sukutapahtumien aikajana 1940-luvulta 1970-luvulle" width="400" class="align-left" />

### Kronologinen aikajana

Näet kaikki sukupuusi tapahtumat vaakasuuntaisella, zoomattavalla aikajanalla. Vieritä ja zoomaa vuosisatojen läpi ja suodata sitten näkymä yhteen henkilöön – tai kaikkiin hänen esivanhempiinsa tai jälkeläisiinsä – tai kaikkeen yhdessä paikassa tapahtuneeseen.

Katso [Aikajana](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Lontoon kartta, josta paikka on valittu ja jossa näkyvät sen valokuva ja tapahtumat" width="400" class="align-right" />

### Interaktiivinen kartta

Näytä kaikki sukupuusi paikat interaktiivisella ja haettavalla kartalla. Hae uusia paikkoja suoraan OpenStreetMapista paikkaa luodessasi, sijoita tietokantasi henkilöt kartalle ja seuraa yhden henkilön elämää yhdistämällä hänen tapahtumansa viivoilla kartalla.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="Lontoo OpenHistoricalMap-tasolla, jonka ajan liukusäädin on asetettu vuoteen 1707" width="400" class="align-left" />

### Historialliset kartat

Muunna Grampsiin mediaobjektina tallennettu historiallinen kartta mukautetuksi karttatasoksi.

Voit myös vaihtaa [OpenHistoricalMap](https://www.openhistoricalmap.org/)-projektin historiallisiin vektorikarttoihin. Vieritä ajan liukusäätimellä sukupuusi paikkojen kehitystä ja näytä paikat, joissa esivanhempasi asuivat tai joissa tapahtumia tapahtui.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Haun tulokset henkilöistä, tapahtumista ja mediasta hakusanalla "Albert"" width="400" class="align-right" />

### Löydä mitä tahansa

Kokotekstihaku kattaa kaikki Gramps-objektityypit, myös tekstimuistiinpanojen sisällön, ja tukee jokerimerkkejä sekä loogisia operaattoreita.

Tarkkoja kyselyjä varten objektien luettelonäkymät tarjoavat [Gramps Object Query Language](../user-guide/goql/)-kieleen perustuvan edistyneen suodatustilan sekä teksti-, tunniste- ja yksityisyyssuodattimet.

Minkä tahansa henkilön sivulta [Ulkoinen haku](../user-guide/external-search/) avaa valmiiksi täytetyn haun FamilySearchissa, Ancestryssä, CompGenissä ja muissa palveluissa – ja voit lisätä omia palveluita.

<div style="clear:both;"></div>

## Rakenna ja tutki
<img src="/features/screenshots/tree-edit.png" alt="Esivanhempipuu muokkaustilassa ja valintaikkuna perheenjäsenen lisäämistä varten" width="400" class="align-left" />

### Rakenna puusi suoraan kaaviossa

Vaihda puunäkymä muokkaustilaan ja kasvata sukupuuta poistumatta kaaviosta. Jokaisessa henkilökortissa on **+**-painike isän, äidin, lapsen tai puolison lisäämistä varten – voit joko yhdistää tietokannassasi jo olevaan henkilöön tai luoda uuden henkilön heti. Jokainen muutos tallennetaan välittömästi.

Katso [Sukupuun muokkaaminen](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="Tekoälyavustaja lukee syntymätodistusta ja ehdottaa uusia tietueita" width="400" class="align-right" />

### Integroitu tekoälyavustaja

Esitä sukupuusi tietoja koskevia kysymyksiä omalla kielelläsi ja saa vastauksia tietojesi perusteella.

Avustaja ei vain tee hakua, vaan kysyy tietoja suoraan tietokannastasi työkalujen avulla, suodattaa henkilöitä, tapahtumia, perheitä ja paikkoja sekä laskee henkilöiden välisiä suhteita. Voit seurata, mitä työkaluja se käyttää vastausta muodostaessaan. Pidemmät kysymykset suoritetaan taustatehtävinä, joten voit siirtyä muualle ja palata myöhemmin.

Avustaja on valinnainen, ja palvelimen ylläpitäjän on [määritettävä se](../install_setup/chat/) tekoälymallipalveluntarjoajan kanssa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Kromosomiselaimessa näkyvät yhdentoista osuman yhteiset DNA-segmentit" width="400" class="align-left" />

### DNA-osumat, kromosomiselaus ja Y-DNA

Lataa DNA-testauspalveluntarjoajasi DNA-osumatiedot, tallenna ne sukupuusi yhteyteen ja tarkastele osumia interaktiivisessa kromosomiselaimessa.

Raakoja Y-kromosomin SNP-tietoja voidaan käyttää henkilön todennäköisimmän [Y-DNA-haploryhmän](../user-guide/y-dna/) määrittämiseen sekä hänen isälinjansa esivanhempien näyttämiseen ihmisen Y-kromosomipuussa aika-arvioineen. Analyysi suoritetaan kokonaan omalla palvelimellasi – tietoja ei lähetetä kolmansille osapuolille.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Maalaus, jossa kaksi henkilöä on merkitty tunnisteilla ja muiden kasvot rajattu" width="400" class="align-right" />

### Merkitse henkilöt valokuviin automaattisella kasvojentunnistuksella

Tunnista esivanhempasi vanhoista perhevalokuvista yhdessä sukulaistesi kanssa. Kasvot tunnistetaan automaattisesti, joten henkilön merkitseminen vaatii kaksi napsautusta.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Tutkimustehtävien luettelo, jossa näkyvät tila, prioriteetti ja tunnisteet" width="400" class="align-left" />

### Integroitu tehtävienhallintasovellus

Gramps Web sisältää integroidun tehtävienhallintasovelluksen sukututkimuksen järjestämistä ja suunnittelua varten. Anna jokaiselle tehtävälle tila, prioriteetti ja tunnisteet, dokumentoi edistymisesi monipuotoisessa tekstikuvauksessa ja liitä mukaan keräämäsi media.

Tehtävät tallennetaan Gramps-tietokantaan lähteinä, joten ne ovat osa sukututkimustietojasi, ja niitä voi käyttää ja muokata myös Gramps Desktopissa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Blogikirjoitus perhevalokuvassa olevien henkilöiden tunnistamisesta" width="400" class="align-right" />

### Sukututkimusblogi mukana

Tiivistä tutkimuksesi kuvallisten blogitarinoiden muotoon ja jaa ne sukulaistesi kanssa. Erillisen editorin avulla uuden kirjoituksen laatiminen on helppoa. Kaikki tiedot tallennetaan Gramps-tietokantaan.

<div style="clear:both;"></div>

## Työskentele yhdessä
<img src="/features/screenshots/list.png" alt="Sukupuun henkilöiden luettelo" width="400" class="align-left" />

### Yksityisyystasot ja käyttäjien käyttöoikeudet

Voit [merkitä tietueet yksityisiksi](../user-guide/privacy/) – aina yksittäiseen nimeen, tapahtumalinkkiin tai DNA-osumaan asti – ja hallita, ketkä käyttäjät saavat tarkastella yksityisiä tietueita. Yksityiset tietueet suodatetaan tietokantatasolla parhaan mahdollisen turvallisuuden takaamiseksi. Lisäksi voit hallita, mitä käyttäjät voivat lisätä ja muokata.

Käyttäjät voivat kirjautua salasanalla tai ulkoisen identiteetintarjoajan kautta käyttäen [OpenID Connectia](../install_setup/oidc/) – Google ja Microsoft ovat valmiina käytettävissä, minkä lisäksi voit käyttää mukautettuja palveluntarjoajia, kuten Keycloakia, Authentikia ja Autheliaa.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Versio, jossa näkyvät henkilötietueeseen tehdyt kenttämuutokset" width="400" class="align-right" />

### Täydellinen muutoshistoria – kumoamistoiminnolla

Jokainen sukupuuhusi tekemäsi muutos tallennetaan. Selaa täydellistä historiaa tapahtumaryhmittäin, tarkastele yksittäisiä muutoksia nähdäksesi tarkasti, mitä kenttiä lisättiin, poistettiin tai muokattiin, ja kumoa tapahtuma, jos se osoittautuu virheeksi. Jokaisen objektin sivulla on myös oma muutoshistoriavälilehti, josta näet, kuka muutti objektia ja milloin.

Katso [Muutoshistoria](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Gramps Desktopin Työkalut-valikko, jossa näkyy Gramps Web Sync -kohta" width="300" class="align-left" />

### Täysi integraatio Gramps Desktopin kanssa

Gramps Web käyttää samaa tietomallia ja tietokantaa kuin [Gramps Desktop](https://gramps-project.org/). Voit selata ja muokata kaikkia samoja [tietuetyyppejä](https://gramps-project.org/wiki/index.php/Gramps_Data_Model): henkilöitä, perheitä, tapahtumia, paikkoja, säilytyspaikkoja, lähteitä, viitteitä, mediaobjekteja ja muistiinpanoja.

Gramps Desktopin [Gramps Web Sync -lisäosan](../administration/sync/) avulla voit synkronoida tietosi molempiin suuntiin, joten voit työskennellä Gramps Desktopissa ja Gramps Webissä rinnakkain.

<div style="clear:both;"></div>

## Raportit ja tietojen vienti
<img src="/features/screenshots/report.png" alt="PDF-muodossa luotu esivanhempiraportti" width="400" class="align-right" />

### Luo tulostettavia raportteja

Gramps Web perustuu samaan ytimeen kuin Gramps Desktop, joten voit luoda suoraan selaimesta lähes kaikki työpöytäsovelluksen tukemat [raportit](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports), kuten sukulaisuussuhdekaaviot tai PDF-muotoiset kirjaraportit.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Vientisivu, jossa näkyy käytettävissä olevien tiedostomuotojen luettelo" width="300" class="align-left" />

### Ei toimittajalukkoa – tietojen tuonti ja vienti

Tuo tietoja eri muodoissa, kuten Gramps XML- ja GEDCOM-muodossa, ja lataa kaikki tietosi milloin tahansa – sukupuutiedot, mediatiedostot ja käyttäjätilit – varmuuskopiointia tai toiselle palvelimelle siirtymistä varten.

Voit esikatsella tuonteja kokeiluajona ennen tietojen kirjoittamista, ja täydellisen varmuuskopion voi palauttaa takaisin puuhun.

<div style="clear:both;"></div>

## Käytä missä tahansa
<img src="/features/screenshots/mobile.png" alt="Sama henkilösivu työpöytätietokoneella ja puhelimessa" width="400" class="align-right" />

### Toimii kaikilla laitteilla

Käytä Gramps Webiä millä tahansa verkkoselaimella varustetulla laitteella: lataa valokuvia, luo tai muokkaa tietueita tai esittele sukupuusi sukulaisille seuraavassa sukujuhlassa.

Gramps Web on progressiivinen verkkosovellus: asenna se aloitusnäyttöön tai työpöydälle, jolloin se toimii natiivisovelluksen tavoin. Työpöytäsovelluksessa [pikanäppäimillä](../user-guide/shortcuts/) pääset kaikkialle muutamalla näppäinpainalluksella – paina `?`, niin näet kaikki pikanäppäimet.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Kielenvalintavalikko" width="300" class="align-left" />

### Täysin kansainvälistetty

Käytä käyttöliittymää millä tahansa yli 50 kielestä, jotka Gramps-yhteisö on kääntänyt.

<div style="clear:both;"></div>

## Ja paljon muuta

- **Ilmoitukset ja taustatehtävät** – tuonnit, viennit, raportit ja indeksien uudelleenluonnit suoritetaan taustalla, ja edistyminen sekä virheet kerätään yhteen paikkaan
- **Tunnisteet, kirjanmerkit ja historia** – järjestä objektit värikoodatuilla tunnisteilla ja palaa nopeasti siihen, mitä olit tekemässä
- **Massamuokkaus** – valitse luettelonäkymissä useita objekteja poistaaksesi ne kerralla tai yhdistääksesi päällekkäiset objektit
- **Mukautettavat luettelonäkymät** – valitse näytettävät sarakkeet ja suodata tekstin, tunnisteen tai yksityisyyden perusteella
- **Tekstintunnistus (OCR)** – poimi tekstiä mediagallerian skannatuista asiakirjoista
- **Tietojen tarkistus** – tarkista puusi epäuskottavien päivämäärien ja muiden tieto-ongelmien varalta
- **Kalenterit** – syötä päivämääriä gregoriaanisen, juliaanisen, heprealaisen, Ranskan tasavaltalaisen, persialaisen, islamilaisen tai ruotsalaisen kalenterin mukaan
- **Tee siitä omasi** – anna sivustollesi oma nimi, teeman värit sekä aloitussivun teksti ja kuva

## Demo

Kirjaudu demoon käyttämällä jotakin seuraavista käyttäjänimi-/salasanapareista. Kukin pari edustaa yhtä Gramps Webin käyttäjäroolia.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

Demo palautetaan alkutilaan kahden tunnin välein, joten kaikki tekemäsi muutokset ovat väliaikaisia.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Siirry demon kirjautumiseen</a>

### Kiitokset

DigitalOcean tukee demoa ystävällisesti.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="DigitalOceanin suosittelumerkki" /></a>
