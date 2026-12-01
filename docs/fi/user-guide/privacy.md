---
title: Yksityiset tietueet
description: 'Näin yksityiset tietueet toimivat Gramps Webissä: kuka voi nähdä ne, miten tietueet merkitään yksityisiksi ja mitä tulee ottaa huomioon.'
---

Mikä tahansa puun tietue voidaan merkitä yksityiseksi. Yhdessä [käyttäjäroolien](../../install_setup/users/#user-roles) kanssa tämä määrittää, kuka näkee mitäkin.

## Kuka näkee mitäkin

Gramps Web ei ole koskaan avoin yleisölle: vain käyttäjät, joilla on tili, voivat nähdä mitään. Grampsissa ”julkinen” tarkoittaa yksinkertaisesti ”ei yksityinen”, eli tietue näkyy kaikille puun kirjautuneille käyttäjille.

| Rooli | Julkiset tietueet | Yksityiset tietueet |
|---|---|---|
| Vieras | katselu | – |
| Jäsen | katselu | katselu |
| Osallistuja | katselu, lisääminen | katselu, lisääminen |
| Muokkaaja, omistaja, ylläpitäjä | katselu, lisääminen, muokkaaminen, poistaminen | katselu, lisääminen, muokkaaminen, poistaminen |

Vieraille yksityisiä tietueita ei ole olemassa: ne jätetään pois sivuilta, luetteloista, hakutuloksista, kaavioista, raporteista, vienneistä ja tekoälyavustajan vastauksista. Tämä varmistetaan palvelimen lukiessa tietokantaa, ei piilottamalla asioita sovelluksessa, joten vieras ei voi saada yksityisiä tietoja käyttöönsä millään muullakaan tavalla.

Tilit, joita ei ole vielä hyväksytty [itserekisteröitymisen](../registration/) jälkeen, eivät voi kirjautua lainkaan.

Jos siis sukulaisten tai muiden vierastilin käyttäjien ei pitäisi nähdä tiettyjä tietoja, merkitse ne yksityisiksi. Jos kaikki puun käyttäjät voivat nähdä kaiken, anna heille jäsenrooli (tai korkeampi rooli), eikä mitään tarvitse merkitä yksityiseksi.

## Elossa olevia henkilöitä ei merkitä automaattisesti yksityisiksi

Mitään ei merkitä automaattisesti yksityiseksi – eivät edes vielä elossa olevat henkilöt. Elossa olevien henkilöiden tiedot näkyvät vieraille, kunnes merkitset ne yksityisiksi. Tämä koskee myös tuotuja puita.

Voit merkitä Gramps Webissä todennäköisesti elossa olevat henkilöt yksityisiksi seuraavasti:

1. Avaa henkilöluettelossa [suodattimen lisäasetukset](../lists/#advanced-filter) ja lisää ehto ”Todennäköisesti elossa olevat henkilöt” (jätä päivämäärä tyhjäksi, jos haluat käyttää tätä päivää). Käytä suodatinta.
2. Napsauta **Valitse**, valitse otsikossa oleva valintaruutu ja valitse **Valitse kaikki**.
3. Valitse **Yksityisyys**-toiminto ja merkitse tietueet yksityisiksi.

”Todennäköisesti elossa” arvioidaan henkilön ja hänen sukulaistensa päivämäärien perusteella. Henkilöiden, joilla ei ole käyttökelpoisia päivämääriä, katsotaan olevan elossa. Tarkista tulos ja pidä mielessä, että arvio voi muuttua, kun lisäät tietoja.

Henkilön merkitseminen yksityiseksi piilottaa henkilön, mutta ei hänen tapahtumiaan, muistiinpanojaan, mediaansa tai perheitään – katso alla. Gramps Desktopissa on enemmän työkaluja useiden toisiinsa liittyvien tietueiden yksityisyyden määrittämiseen kerralla, ja voit käyttää niitä [Sync-lisäosan](../../administration/sync/) avulla.

Myöhemmin kuolevat henkilöt eivät myöskään muutu automaattisesti julkisiksi. Se, haluatko näin tapahtuvan, on sinun päätettävissäsi – monet tutkijat haluavat pitää kerätyt tiedot yksityisinä jonkin aikaa.

## Lukkokuvakkeiden tulkitseminen

Yksityisiä tietoja katsella voivat käyttäjät näkevät yksityisten kohteiden vieressä lukon. Lukkoja on kahdenlaisia:

- **Täytetty lukko** – itse tietue on yksityinen. Esimerkiksi henkilön sivulla tapahtuman vieressä oleva täytetty lukko tarkoittaa, että tapahtuma on yksityinen, ja lapsen vieressä oleva täytetty lukko tarkoittaa, että lapsi on yksityinen.
- **Ääriviivalukko** – vain *linkki* on yksityinen, ei tietue, johon se johtaa. Esimerkiksi henkilön linkki tapahtumaan voi olla yksityinen, vaikka itse tapahtuma on julkinen. Tapahtuma piilotetaan tällöin kyseisen henkilön sivulta, mutta se näkyy edelleen muualla, kuten muiden osallistujien sivuilla tai tapahtumaluettelossa.

Jos sekä tietue että sen linkki ovat yksityisiä, näytetään täytetty lukko.

Sama erottelu koskee lapsia (lasta tai lapsen linkkiä perheeseen), sidoksia, lähteen säilölinkkejä ja galleriassa olevia medioita. Nimet, ominaisuudet, osoitteet ja URL-osoitteet kuuluvat tietueeseensa, ja niiden yhteydessä näkyy vain täytetty lukko.

## Tietueen merkitseminen yksityiseksi

Tarvitset muokkausoikeudet yksityisyyden muuttamiseen.

- **Kokonainen tietue**: avaa sen sivu, siirry muokkaustilaan ja napsauta työkalupalkin lukkopainiketta.
- **Tietueen osa** – vaihtoehtoinen nimi, ominaisuus, osoite, URL-osoite, sidos, lapsilinkki tai säilölinkki: avaa kyseisen kohteen muokkausikkuna ja ota **Yksityinen**-kytkin käyttöön. Ensisijaisella nimellä ei ole tätä kytkintä, koska henkilö näkyisi muuten muodossa ”Yksityinen”.
- **Henkilön tai perheen sivulla oleva tapahtuma**: tapahtuman muokkausikkunassa on yksityisyyskytkin itse tapahtumalle. Jos tapahtuma on jaettu muiden henkilöiden kanssa, sitä voi muokata vasta, kun valitset **Muokkaa kaikille**, koska tapahtuma muuttuu yksityiseksi kaikkien osalta.
- **Henkilön linkki tapahtumaan**: avaa tapahtumasivulla osallistujan rivi muokkaustilassa. Siellä oleva yksityisyyskytkin koskee vain kyseisen osallistujan linkkiä, joten tapahtuma säilyy muiden osallistujien näkyvissä.
- **Galleriassa oleva mediaobjekti**: napsauta muokkaustilassa ruudun kulmassa olevaa lukkoa.
- **Useita tietueita kerralla**: valitse ne luettelosta ja käytä **Yksityisyys**-toimintoa, katso [Luettelot](../lists/#tags-and-privacy).

Voit tarkistaa, mitkä luettelon tietueet ovat yksityisiä, ottamalla luettelon sarakevalitsimessa käyttöön **Yksityisyys**-sarakkeen.

## Huomioitavaa

- Tietueen merkitseminen yksityiseksi ei merkitse siihen linkitettyjä tietueita yksityisiksi. Jos henkilö on yksityinen, hänen tapahtumansa, perheet, joihin hän kuuluu, ja häneen liitetyt muistiinpanot näkyvät edelleen, ellei niitä ole merkitty yksityisiksi. Tarkista toisiinsa liittyvät tietueet suodattimen lisäasetusten tai **Yksityisyys**-sarakkeen avulla.
- Perheen tai tapahtuman merkitseminen yksityiseksi piilottaa sen, mutta ei siihen kuuluvia henkilöitä.
- [DNA-osumat ja Y-DNA-tiedot](../dna-matches/#private-matches) sisältävät omissa valintaikkunoissaan **Yksityinen**-kytkimen.
- Käyttäjän, joka ei voi tarkastella yksityisiä tietoja, tekemät viennit ja media-arkistot eivät sisällä yksityisiä tietueita tai tiedostoja.
- Yksityisyys on Grampsin ominaisuus, joten Gramps Desktopissa yksityisiksi merkityt tietueet ovat yksityisiä myös Gramps Webissä ja päinvastoin.
