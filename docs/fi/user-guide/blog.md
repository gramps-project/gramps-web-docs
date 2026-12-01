---
title: Käytä sisäänrakennettua blogia
description: Kuinka kirjoitat ja julkaiset sukuhistoriaasi liittyviä tarinoita Gramps Webin sisäänrakennetulla blogilla.
---

Blogi on tarkoitettu sukuhistoriaasi liittyvän tutkimuksen tarinoiden esittelyyn.

Gramps-tietokannassa blogikirjoitukset esitetään lähteinä, joihin on liitetty muistiinpano, joka sisältää blogin tekstin, sekä valinnaisesti blogikirjoituksen kuvien mediatiedostoja. Gramps Web käsittelee jokaista lähdettä, jolla on tunniste `Blog`, blogiartikkelina.

## Lisää blogikirjoitus

Nopein tapa kirjoittaa kirjoitus on käyttää Gramps Webin erillistä **Uusi blogikirjoitus** -lomaketta. Avaa se joko Blogin sivulla olevasta sinisestä **+**-painikkeesta tai yläreunan sovelluspalkin **Lisää**-valikosta (pluskuvake) valitsemalla **Blogikirjoitus**.

Lomakkeessa on seuraavat kentät:

- **Otsikko** – kirjoituksen otsikko (pakollinen)
- **Tekijä** – kuka kirjoitti sen
- **Sisältö** – kirjoituksen tekstieditori
- **Media** – yksi tai useampi mediaobjekti. Ensimmäisestä tulee tekstin yläpuolella näytettävä esikatselukuva; kaikki kuvat näytetään sen alla galleriassa.
- **Tunnisteet** ja **yksityinen**-kytkin, kuten kaikilla muillakin objekteilla

Lomakkeen tallentaminen luo taustalla olevan lähteen, muistiinpanon ja `Blog`-tunnisteen puolestasi, kuten [alla](#relation-between-blog-and-sources) kuvataan.

### Kirjoituksen lisääminen manuaalisesti

Voit myös luoda kirjoituksen muodostamalla taustalla olevat objektit itse. Tämä on ainoa tapa tehdä se Gramps Desktopissa ([synkronoitu](../../administration/sync/) Gramps Webin kanssa), ja vaiheet ovat samat molemmissa sovelluksissa:

- Lisää uusi lähde. Lähteen otsikosta tulee blogikirjoituksesi otsikko ja lähteen tekijästä kirjoituksen tekijä.
- Yhdistä lähde halutessasi Gramps Web -blogiasi vastaavaan arkistoon
- Lisää lähteeseen uusi muistiinpano. Kirjoita blogikirjoituksesi ja kopioi teksti muistiinpanoon.
- Lisää lähteeseen halutessasi yksi tai useampi mediatiedosto. Ensimmäistä mediatiedostoa käytetään tekstin yläpuolella näytettävänä kirjoituksen esikatselukuvana. Kaikki mediatiedostot näytetään tekstin alapuolella galleriassa.
- Lisää lähteeseen tunniste `Blog` (luo se, jos sitä ei ole)

## Blogin ja lähteiden välinen suhde

Koska blogikirjoitukset ovat vain lähteitä, kaikki blogiartikkelit näkyvät myös lähteiden luettelossa ja lähteinä hauissa. Lähdenäkymässä on painike "näytä blogissa", joka vie sinut kyseisen blogikirjoituksen bloginäkymään. Blogikirjoituksen URL-osoite sisältää myös vastaavan lähteen Gramps ID:n, joten osoitteessa `yourdomain.com/blog/S0123` oleva artikkeli vastaa lähdettä osoitteessa `yourdomain.com/source/S0123`.

Jokaisen blogikirjoituksen alareunassa on painike "tiedot", joka vie sinut lähdenäkymään.
