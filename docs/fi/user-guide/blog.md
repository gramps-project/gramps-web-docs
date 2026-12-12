---
title: Käytä sisäänrakennettua blogia
description: Kuinka kirjoitat ja julkaiset sukututkimukseesi liittyviä tarinoita Gramps Webin sisäänrakennetulla blogilla.
---

Blogi on tarkoitettu sukututkimukseesi liittyvien tarinoiden esittelyyn.

Gramps-tietokannassa blogikirjoitukset esitetään lähteinä, joihin on liitetty muistiinpano, joka sisältää blogin tekstin, sekä valinnaisesti blogikirjoituksen kuvien mediatiedostoja. Gramps Web käsittelee jokaista lähdettä, jolla on tunniste `Blog`, blogiartikkelina.

## Lisää blogikirjoitus

Nopein tapa kirjoittaa kirjoitus on käyttää Gramps Webin erillistä **Uusi blogikirjoitus** -lomaketta. Avaa se joko blogisivun sinisestä **+**-painikkeesta tai yläreunan sovelluspalkin **Lisää**-valikosta (pluskuvake) valitsemalla **Blogikirjoitus**.

Lomakkeessa on seuraavat kentät:

- **Otsikko** – kirjoituksen otsikko (pakollinen)
- **Tekijä** – kirjoituksen kirjoittaja
- **Päiväys** – kirjoituksen päiväys, joka määrittää sen sijainnin blogissa. Kirjoituksen myöhempi muokkaaminen ei muuta sitä.
- **Sisältö** – itse kirjoitusta varten tarkoitettu rich-text-editori
- **Media** – yksi tai useampi mediaobjekti. Ensimmäisestä tulee tekstin yläpuolella näytettävä esikatselukuva; kaikki kuvat näytetään niiden alapuolella galleriana.
- **Tunnisteet** ja **yksityinen**-kytkin, kuten muillakin objekteilla

Lomakkeen tallentaminen luo taustalla olevan lähteen, muistiinpanon ja `Blog`-tunnisteen puolestasi, kuten [alla](#relation-between-blog-and-sources) kuvataan.

Voit muokata tai poistaa kirjoituksen avaamalla sen muokkaustilassa. Kirjoituksen poistaminen poistaa sen lähteen, mutta säilyttää muistiinpanon teksteineen.

### Kirjoituksen lisääminen manuaalisesti

Voit myös luoda kirjoituksen rakentamalla taustalla olevat objektit itse. Tämä on ainoa tapa tehdä se Gramps Desktopissa ([synkronoitu](../../administration/sync/) Gramps Webin kanssa), ja vaiheet ovat samat molemmissa sovelluksissa:

- Lisää uusi lähde. Lähteen otsikosta tulee blogikirjoituksesi otsikko ja lähteen tekijästä kirjoituksen tekijä.
- Voit halutessasi liittää lähteen Gramps Web -blogiasi vastaavaan arkistoon.
- Lisää lähteeseen uusi muistiinpano. Kirjoita blogikirjoituksesi ja kopioi teksti muistiinpanoon.
- Voit halutessasi lisätä lähteeseen yhden tai useamman mediatiedoston. Ensimmäistä mediatiedostoa käytetään tekstin yläpuolella näytettävänä kirjoituksen esikatselukuvana. Kaikki mediatiedostot näytetään tekstin alapuolella galleriana.
- Lisää lähteeseen tunniste `Blog` (luo se, jos sitä ei ole).
- Voit halutessasi lisätä lähteeseen `Date`-määritteen, jonka arvoksi asetetaan kirjoituksen päiväys, esimerkiksi `2026-12-24`. Jos sitä ei ole, käytetään lähteen viimeisimmän muutoksen päivämäärää.

## Blogin ja lähteiden välinen suhde

Koska blogikirjoitukset ovat vain lähteitä, kaikki blogiartikkelit näkyvät myös lähdeluettelossa ja löytyvät lähteinä hauissa. Lähdenäkymässä on painike ”näytä blogissa”, joka vie sinut kyseisen blogikirjoituksen bloginäkymään. Blogikirjoituksen URL-osoite sisältää myös vastaavan lähteen Gramps-tunnuksen, joten osoitteessa `yourdomain.com/blog/S0123` oleva artikkeli vastaa lähdettä osoitteessa `yourdomain.com/source/S0123`.

Jokaisen blogikirjoituksen alareunassa on painike ”tiedot”, joka vie sinut lähdenäkymään.
