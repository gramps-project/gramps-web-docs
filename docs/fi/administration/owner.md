---
title: Luo tili puun omistajalle
description: Näin luot uuden Gramps Web -instanssin ensimmäisen ylläpitäjä- tai puun omistajatilin yhden puun ja usean puun kokoonpanoissa.
---

Ennen kuin voit aloittaa Gramps Webin käytön, sinun on luotava tili puun omistajalle. Jos tietylle puulle ei ole olemassa käyttäjätiliä, näkyviin tulee lomake tilin luomista varten. Lomake määräytyy sen mukaan, onko palvelin määritetty yhtä vai useita puita varten.

## Yhden puun kokoonpano: luo ylläpitäjätili

Kun palvelin on määritetty yhtä puuta varten eikä käyttäjätilejä ole vielä olemassa, Gramps Webin avaaminen näyttää lomakkeen ylläpitäjätilin luomista varten. Ylläpitäjä toimii sekä (yhden) puun omistajana että asennuksen ylläpitäjänä. Lomakkeella voi myös määrittää sähköpostiasetukset, joita tarvitaan sähköposti-ilmoituksiin (esim. käyttäjän salasanan palauttamiseen). Jos sähköpostiasetukset on jo lisätty palvelimelle määritystiedoston tai ympäristömuuttujien kautta, tämän lomakkeen osan voi jättää tyhjäksi.

Salasana on syötettävä kahdesti; lomakkeen voi lähettää vasta, kun molemmat syötteet täsmäävät.

Jos instanssi on jo määritetty, lomakkeen osoitteen avaaminen näyttää viestin, jossa sinua pyydetään kirjautumaan sisään olemassa olevalla tilillä.

## Usean puun kokoonpano: luo ylläpitäjätili

Usean puun kokoonpanossa sama lomake ylläpitäjätilin luomista varten näytetään, jos käyttäjiä ei ole *missään puussa* eli kun palvelin on juuri luotu.

## Usean puun kokoonpano: luo puun omistajan tili

Usean puun kokoonpanossa jokainen käyttäjä on yhdistetty yhteen puuhun. Vaikka muissa puissa olisi jo käyttäjiä, verkkokäyttöliittymässä voidaan luoda puun omistaja, jos *tälle puulle* ei vielä ole omistajaa.

Omistajan luomislomaketta ei kuitenkaan näytetä automaattisesti Gramps Webin etusivulla, joka on sama kaikille puille. Sen sijaan lomakkeeseen pääsee osoitteessa `https://my-gramps-instance/firstrun/my-tree-id`, jossa `https://my-gramps-instance` on Gramps Web -asennuksesi perusosoite ja `my-tree-id` on puusi tunnus.

Sivuston ylläpitäjä voi luoda uuden puun esimerkiksi seuraavasti:

- Luo puu REST-sovellusliittymän kautta ja hanki uuden puun tunnus
- Jaa omistajan luomislomakkeen linkki sopivalla puun tunnuksella puun tulevalle omistajalle

Puun omistajan luomislomake vastaa edellä kuvattua ylläpitäjän luomislomaketta, paitsi että se ei salli sähköpostiasetusten muuttamista (mikä on sallittu vain ylläpitäjille).
