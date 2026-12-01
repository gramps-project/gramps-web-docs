---
title: Tietojen tarkistaminen ja vahvistaminen
description: Perhepuun tietokantavirheiden ja epäuskottavien tietojen etsiminen ja korjaaminen Tarkista ja korjaa - sekä Vahvista tiedot -työkaluilla.
---

[Hallinta-asetusten](../settings/) **Perhepuun käsittely** -osio sisältää kaksi perhepuun tarkistamiseen tarkoitettua työkalua: toinen tietokannan teknisten ongelmien ja toinen epäuskottavien tietojen tarkistamiseen.

## Tietokannan tarkistaminen ja korjaaminen

Tämä työkalu tarkistaa Gramps-tietokannan sisäiset epäjohdonmukaisuudet ja korjaa ne, jotka se pystyy korjaamaan – vastaavasti kuin Gramps Desktopin [Tietokannan tarkistaminen ja korjaaminen -työkalu](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database).

Napsauta **Tarkista ja korjaa** ja odota edistymisen ilmaisimen valmistumista. Tulos näytetään painikkeen alapuolella:

- Jos virheitä ei löytynyt, näytetään vahvistusviesti.
- Jos virheitä löytyi, näytetään yhteenveto tehdyistä korjauksista.

Suorita tämä työkalu, jos kohtaat odottamattomia virheitä tai toimintaa, jonka tietokannan epäjohdonmukaisuudet saattavat aiheuttaa, kuten objektien välisten suhteiden puuttumista.

## Tietojen vahvistaminen

Kun [Tietokannan tarkistaminen ja korjaaminen](#check-and-repair-database) etsii *teknisiä* epäjohdonmukaisuuksia, tämä työkalu etsii *epäuskottavia* tietoja – vastaavasti kuin Gramps Desktopin [Tietojen vahvistaminen -työkalu](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data). Se ilmoittaa asioista, jotka eivät ole mahdottomia mutta ovat niin epätodennäköisiä, että ne kannattaa tarkistaa uudelleen, kuten 12-vuotiaasta äidistä tai 130-vuotiaaksi eläneestä henkilöstä.

Kohdassa **Asetukset** voit säätää testien käyttämiä raja-arvoja – enimmäisikää, avioliiton solmimisen tai lasten saamisen vähimmäis- ja enimmäisikää, lasten enimmäismäärää ja niin edelleen – sekä sitä, arvioidaanko puuttuvia tai epätarkkoja päivämääriä ja ilmoitetaanko virheellisistä päivämääristä, kuten 31. helmikuuta. Muuttamasi asetukset tallennetaan selaimeesi seuraavaa käyttökertaa varten; **Palauta** palauttaa oletusasetukset.

Aloita napsauttamalla **Vahvista tiedot**. Tarkistus suoritetaan taustatehtävänä, minkä jälkeen löydökset näytetään kohdassa **Tietojen vahvistamisen tulokset**. Tämä työkalu ei muuta mitään: se ilmoittaa vain, mitä se löytää.

:::note
Löydös ei ole todiste virheestä. Pitkiä elinikiä ja suuria ikäeroja esiintyy, joten käsittele tuloksia luettelona tarkistettavista asioista, älä korjattavista asioista.
:::
