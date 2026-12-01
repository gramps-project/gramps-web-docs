---
title: Tietojen tuominen
description: Sukupuun tuominen Gramps Webiin GEDCOM-tiedostosta, Gramps XML -tiedostosta tai muista sukututkimusohjelmista sekä yleisten tuontiongelmien ratkaiseminen.
---

Voit tuoda olemassa olevan sukupuun Gramps Webiin lataamalla tiedoston, joka on viety toisesta sukututkimusohjelmasta, verkkopalvelusta tai Gramps Desktopista.

Tuonnilla on oma sivunsa, joka on puiden omistajien ja ylläpitäjien käytettävissä. Avaa se valitsemalla **Import Family Tree** **Data**-osiosta [hallinta-asetuksissa](../settings/) (yläpalkin käyttäjäkuvake ▸ Administration). Kun puu on vielä tyhjä, kotisivun, sukupuun ja luetteloiden "Get started" -kortin **Import Family Tree** -painike johtaa myös sinne.

## Käytettävä tiedosto

| Lähtöpaikka | Vie sukupuusi muodossa | Tiedostopääte |
|---|---|---|
| Toinen sukututkimusohjelma tai verkkopalvelu | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Taulukkolaskentaohjelma | Gramps CSV | `.csv` |
| Osoitekirja | vCard | `.vcf` |

GEDCOM on yleinen tiedonsiirtomuoto, jonka lähes kaikki sukututkimusohjelmat ja verkkopalvelut voivat viedä. Etsi ohjelmasta tai verkkosivustolta vaihtoehto "Export" tai "Download" ja valitse GEDCOM, jos tarjolla on useita muotoja. Gramps Wikin sivulla [Import from another genealogy program](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) on tietoja tietyistä ohjelmista.

Jos käytät Gramps Desktopia, valitse GEDCOMin sijaan Gramps XML (`.gramps`). Se sisältää kaikki Grampsin tiedot ilman häviöitä, ja verkko- ja offline-puusi säilyttävät samat tunnisteet, joten ne voidaan [synkronoida](../sync/). Katso alla oleva kohta [Gramps Desktopista tulevat tiedot](#coming-from-gramps-desktop).

## Sukupuutiedoston tuominen

1. Avaa tuontisivu edellä kuvatulla tavalla.
2. Valitse tiedosto kohdassa "Import Family Tree" ja napsauta **Import**. Latauksen eteneminen näytetään.
3. Tiedosto luetaan ensin, ja "Confirm Import" -valintaikkunassa näytetään, kuinka monta objektia se sisältää (henkilöitä, perheitä, tapahtumia, paikkoja ja niin edelleen) sekä tuojan [raportti](#the-import-report), jos sellainen on. Mitään ei ole vielä lisätty sukupuuhusi. Tarkista, että määrät vaikuttavat uskottavilta, ja jatka napsauttamalla **Import** tai keskeytä ilman muutoksia napsauttamalla **Cancel**. Jos puussasi on jo henkilöitä, valintaikkuna varoittaa, että samojen tietojen tuominen uudelleen luo kaksoiskappaleita.
4. Tuonti suoritetaan taustalla ja etenemisilmaisin näytetään. Kun tiedot on tuotu, hakemisto päivitetään, mikä voi suuressa puussa kestää jonkin aikaa. Jos tuonti epäonnistuu, syy näytetään.
5. Jos puussa ei vielä ole kotihenkilöä, sinua pyydetään valitsemaan sellainen.

Kun tuonti on valmis, tarkista tulos: vertaa kotisivun **Statistics**-paneelissa näkyvää henkilömäärää vanhassa ohjelmassasi näkyvään määrään ja avaa hyvin tuntemasi perhe varmistaaksesi, että vanhemmat, lapset, päivämäärät ja paikat siirtyivät odotetusti. Jos tiedosto viittaa valokuviin tai muihin mediatiedostoihin, lisää ne seuraavaksi saman sivun kohdassa [Import Media Files](../import-media/).

:::caution
Tavallinen tuonti on pelkästään lisäävä: se luo aina uusia objekteja eikä koskaan päivitä tai poista olemassa olevia objekteja, vaikka puussasi olisi jo objekteja, joilla on sama Gramps-tunnus tai kahva. Saman tiedoston tuominen kahdesti – tai sellaisen tiedoston tuominen, joka sisältää samoja tietoja kuin puussa jo olevat tiedot – luo jokaisesta vastaavasta objektista kaksoiskappaleen sen sijaan, että objektit yhdistettäisiin tai ohitettaisiin.

Jos sinun on tuotava muualla tehtyjä muutoksia puuhun, joka on jo tuotu, käytä sen sijaan toimintoa [Restore from Backup](../backups/#restore-from-backup). Se korvaa puun vastaamaan ladattua tiedostoa sen sijaan, että lisäisi siihen tietoja. Tämä edellyttää Gramps XML -tiedostoa tai Gramps Web -varmuuskopiota.
:::

## Tuontiraportti

Tuojat ilmoittavat, mitä ne eivät pystyneet tuomaan kokonaan, esimerkiksi GEDCOM-riveistä, joita ne eivät ymmärtäneet, tiedostosta puuttuvista tietueviittauksista tai vanhentuneesta tiedostomuodosta. Raportti näytetään kohdassa **Report** sekä vahvistusikkunassa että tuonnin jälkeen. Lue se ennen vahvistamista: se selittää usein ongelmat, jotka muuten huomaisit vasta myöhemmin puussa.

Kaikki viestit eivät ole ongelmia – monet GEDCOM-tiedostot sisältävät ohjelmakohtaisia tietoja, jotka ilmoitetaan mutta säilytetään; katso [Ohjelmakohtaiset tiedot](#program-specific-data). Raportin vieressä olevilla painikkeilla voit kopioida raportin tai ladata sen tekstitiedostona esimerkiksi pyytääksesi apua [foorumilla](../../help/help/).

## Käyttökiintiöt

Palvelimen ylläpitäjä voi asettaa puullesi rajoituksia (katso [Palvelimen määritykset](../../install_setup/configuration/)). **Data**-osion yläosassa näytetään nykyinen käyttö suhteessa näihin rajoituksiin:

- **People** – puun henkilöobjektien määrä suhteessa määritettyyn enimmäismäärään (∞, jos rajoittamaton)
- **Media storage** – ladattujen mediatiedostojen kokonaiskoko suhteessa määritettyyn tallennuskiintiöön (∞, jos rajoittamaton)

Jos tuonti ylittäisi henkilömäärän rajan, koko tuonti hylätään.

## GEDCOM-tiedostot

Sekä GEDCOM 5.5.1- että GEDCOM 7 -tiedostoja voidaan tuoda. Huomioi seuraavat asiat.

### Merkkikoodaus

GEDCOM 5.5.1 -tiedosto ilmoittaa merkkikoodauksensa otsakkeessa. UTF-8-, UTF-16-, ANSEL- ja Windows (ANSI) -koodauksia tuetaan. Jos aksenttimerkkejä tai muita erikoismerkkejä sisältävät nimet näyttävät tuonnin jälkeen vääristyneiltä (esimerkiksi `MÃ¼ller` eikä `Müller`), tiedosto on todennäköisesti viety eri koodauksella kuin mitä siinä ilmoitetaan. Vie tiedosto uudelleen vanhasta ohjelmastasi ja valitse UTF-8, jos ohjelma tarjoaa vaihtoehdon, ja [aloita alusta](#starting-over).

GEDCOM 7 -tiedostojen on aina oltava UTF-8-koodattuja; muut tiedostot hylätään virheellä "Invalid GEDCOM file".

### Ohjelmakohtaiset tiedot

Monet ohjelmat lisäävät GEDCOMiin omia laajennuksiaan, joita muut ohjelmat eivät ymmärrä. Gramps ei poista tällaisia tietoja huomaamatta: rivit, joita se ei pysty tulkitsemaan, kerätään "GEDCOM import" -tyyppiseen muistiinpanoon, joka liitetään henkilöön, perheeseen tai muuhun asiaankuuluvaan objektiin. Tarkista nämä muistiinpanot nähdäksesi, jäikö jotain tärkeää siirtymättä.

### Mediatiedostot

GEDCOM-tiedosto sisältää viittauksia mediatiedostoihin (kuten valokuviin tai skannattuihin asiakirjoihin), mutta ei itse tiedostoja. Tuonnin jälkeen mediaobjektit ovat puussasi, mutta niiden tiedostot puuttuvat. Tämä näytetään kohdassa [Media file status](../import-media/#media-file-status). Tiedostojen lisäämisestä kerrotaan kohdassa [Import media files](../import-media/).

## Gramps Desktopista tulevat tiedot

Jos käytät Gramps Desktopia, tietokantasi valmistelemiseksi on kaksi vaihetta, jotta kaikki toimii myöhemmin sujuvasti.

1. Tarkista ja korjaa tietokanta
    - Valinnainen: luo tietokannan varmuuskopio viemällä se Gramps XML -muodossa
    - Suorita [Check and repair database tool](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Tämä korjaa joitakin sisäisiä epäjohdonmukaisuuksia, jotka voivat aiheuttaa ongelmia Gramps Webissä.
2. Muunna medialinkit suhteellisiksi
    - Käytä Gramps Media Manageria [muuntaaksesi kaikki medialinkit absoluuttisista suhteellisiksi](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Huomaa, että suhteellisia linkkejä käytettäessäkin Grampsin mediakansion ulkopuolella olevat mediatiedostot eivät toimi oikein, kun tietoja synkronoidaan Gramps Webin kanssa.

Vie sitten sukupuusi Gramps XML -muodossa (`.gramps`), tuo se edellä kuvatulla tavalla ja [lataa mediatiedostosi](../import-media/). Jos haluat jatkaa saman puun käsittelyä tietokoneellasi ja verkossa, käytä [Gramps Web Sync -lisäosaa](../sync/).

### Miksi Gramps XML -pakettia ei tueta?

Vaikka Gramps XML (`.gramps`) on suositeltu tietojen tuontimuoto, Gramps XML *package* (`.gpkg`) ei ole Gramps Webin tukema. Tämä johtuu siitä, että mediatiedostojen tuonti- ja vientirutiinit eivät sovellu käytettäviksi verkkopalvelimella.

## Yleiset ongelmat

**"Unsupported format".** Vain [yllä](#which-file-to-use) luetellut tiedostopäätteet voidaan tuoda. Jos ohjelmasi tai verkkopalvelusi toimitti ZIP-arkiston, pura se ja lataa sen sisältä löytyvä `.ged`-tiedosto.

**Kaikki näkyy kahdesti.** Sama tiedosto tuotiin kahdesti. Koska tuonnit eivät yhdistä tietoja, [aloita alusta](#starting-over).

**Vääristyneet erikoismerkit.** Katso kohta [Merkkikoodaus](#character-encoding).

**Valokuvat puuttuvat.** Katso kohta [Mediatiedostojen tuominen](../import-media/).

### Aloittaminen alusta

Jos tuonti meni pieleen tai haluat korjata jotain vanhassa ohjelmassasi ja tuoda tiedot uudelleen, tyhjennä ensin puu toiminnolla [Delete all objects](#delete-all-objects) ja tuo sitten korjattu tiedosto. Huomaa, että tämä poistaa myös kaikki Gramps Webissä tuonnin jälkeen tekemäsi muutokset.

### Kaikkien objektien poistaminen

:::danger
Objektien poistaminen on **peruuttamatonta**. Tee [varmuuskopio](../backups/) ennen jatkamista.
:::

**Delete all objects** löytyy [hallinta-asetusten](../settings/) **Danger Zone** -osiosta. Kun napsautat **Delete**, avautuvassa valintaikkunassa voit valita poistettavaksi:

- **All objects** – tyhjentää puun kokonaan
- **Specific object types** – esimerkiksi vain tapahtumat tai vain mediaobjektit

Sinua pyydetään todentamaan henkilöllisyytesi uudelleen (kirjautumaan uudelleen) toiminnon vahvistamiseksi. Poisto suoritetaan taustatehtävänä ja etenemisilmaisin näytetään.

:::caution
Vain joidenkin objektityyppien poistaminen (kaikkien objektien poistamisen sijaan kerralla) voi kestää erittäin kauan suurissa puissa, koska palvelimen on tarkistettava ja päivitettävä kaikki objektien väliset suhteet.
:::
