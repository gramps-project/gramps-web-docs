---
title: Rekisteröityminen
description: Uuden käyttäjätilin rekisteröiminen Gramps Web -instanssiin ja sen käyttöönotto puun omistajan toimesta.
---

Yhden puun asennuksessa kuka tahansa voi rekisteröidä uuden tilin Gramps Web -instanssiin, mutta sivuston omistajan on otettava se manuaalisesti käyttöön, ennen kuin sitä voi käyttää kirjautumiseen.

Usean puun asennuksessa käyttäjät tarvitsevat lisäksi puun tunnuksen rekisteröityäkseen; käytännössä tämä tarkoittaa, että he voivat rekisteröityä puun omistajan jakaman rekisteröitymislinkin avulla.

## 1. Etsi rekisteröitymislomake

Gramps Webin etusivun kirjautumislomakkeessa on yleensä linkki "Rekisteröi uusi tili".

Jos tämä linkki puuttuu, rekisteröityminen on joko poistettu käytöstä tällä palvelimella tai kyseessä on Gramps Webin usean puun asennus. Ota kummassakin tapauksessa yhteyttä puun omistajaan, joka voi luoda sinulle tilin tai lähettää sinulle rekisteröitymislinkin.

Jos palvelin tukee ulkoisella tilillä (kuten Googlella, Microsoftilla tai organisaatiosi kertakirjautumisella) kirjautumista, rekisteröitymissivu tarjoaa myös nämä vaihtoehdot. Yhden niistä valitseminen luo tilisi ilman salasanaa ja alla kuvattua sähköpostivahvistusta. Ellei palvelin määritä rooleja automaattisesti, puun omistajan on silti otettava tili käyttöön (vaihe 4).

Puun omistaja voi etsiä ja kopioida rekisteröitymislinkin kohdasta [Asetukset > Hallitse käyttäjiä](../../administration/users/#registration-link-multi-tree-setup-only).

## 2. Lähetä rekisteröitymislomake

Rekisteröitymislomakkeessa on neljä pakollista kenttää: käyttäjänimi, salasana, sähköpostiosoite ja koko nimi. Kun kaikki neljä kenttää on täytetty, käynnistä rekisteröitymisprosessi napsauttamalla "lähetä".


## 3. Vahvista sähköpostiosoite

Kun lomake on lähetetty, annettuun sähköpostiosoitteeseen lähetetään automaattinen sähköposti, joka sisältää sähköpostiosoitteen vahvistuslinkin. Sen napsauttaminen avaa vahvistussivun.

Jos vahvistussähköpostia ei saavu (ja olet tarkistanut Roskaposti-kansion), Gramps Web -palvelimen ylläpitäjä ei ehkä ole määrittänyt sähköpostia oikein.

## 4. Ota tili käyttöön

Kun sähköpostiosoite on vahvistettu, puun omistaja saa sähköposti-ilmoituksen ja voi ottaa uuden käyttäjätilin käyttöön kohdassa **Asetukset > Hallitse käyttäjiä**. Tili näkyy siellä kohdassa **Odottavat tilit**, ja sen käyttäjärooli voidaan vaihtaa roolista "poistettu käytöstä" mihin tahansa [muuhun rooliin](../../install_setup/users/).

Huomaa, että uusi käyttäjä *ei* saa automaattista ilmoitusta tilinsä käyttöönotosta, joten ylläpitäjän kannattaa ilmoittaa siitä hänelle henkilökohtaisesti.
