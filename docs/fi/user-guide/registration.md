---
title: Rekisteröityminen
description: Uuden käyttäjätilin rekisteröiminen Gramps Web -instanssiin ja sen käyttöönotto sukupuun omistajan toimesta.
---

Yhden sukupuun asennuksessa kuka tahansa voi rekisteröidä uuden tilin Gramps Web -instanssiin, mutta sivuston omistajan on otettava se manuaalisesti käyttöön, ennen kuin sillä voi kirjautua sisään.

Usean sukupuun asennuksessa käyttäjät tarvitsevat lisäksi sukupuun tunnisteen rekisteröitymistä varten; käytännössä tämä tarkoittaa, että he voivat rekisteröityä sukupuun omistajan jakaman rekisteröitymislinkin avulla.

## 1. Etsi rekisteröitymislomake

Gramps Webin etusivun kirjautumislomakkeessa on yleensä linkki "Rekisteröi uusi tili".

Jos tämä linkki puuttuu, rekisteröityminen on joko poistettu käytöstä tällä palvelimella tai kyseessä on Gramps Webin usean sukupuun asennus. Kummassakin tapauksessa ota yhteyttä sukupuun omistajaan, joka voi luoda sinulle tilin tai lähettää sinulle rekisteröitymislinkin.

Jos palvelin tukee kirjautumista ulkoisella tilillä (kuten Googlella, Microsoftilla tai organisaatiosi kertakirjautumisella), myös nämä vaihtoehdot ovat käytettävissä rekisteröitymissivulla. Yhden niistä valitseminen luo tilisi ilman salasanaa ja alla kuvattua sähköpostivahvistusta. Ellei palvelin määritä rooleja automaattisesti, sukupuun omistajan on silti otettava tili käyttöön (vaihe 4).

Sukupuun omistaja voi etsiä ja kopioida rekisteröitymislinkin kohdasta Settings/Administration.

## 2. Lähetä rekisteröitymislomake

Rekisteröitymislomakkeessa on neljä pakollista kenttää: käyttäjänimi, salasana, sähköpostiosoite ja koko nimi. Kun kaikki neljä kenttää on täytetty, käynnistä rekisteröitymisprosessi napsauttamalla "submit".


## 3. Vahvista sähköpostiosoite

Kun lomake on lähetetty, annettuun sähköpostiosoitteeseen lähetetään automaattinen sähköpostiviesti, joka sisältää sähköpostivahvistuslinkin. Sen napsauttaminen avaa vahvistussivun.

Jos vahvistusviesti ei saavu (ja olet tarkistanut Roskaposti-kansion), Gramps Web -palvelimen ylläpitäjä ei ehkä ole määrittänyt sähköpostia oikein.

## 4. Ota tili käyttöön

Kun sähköpostiosoite on vahvistettu, sukupuun omistaja saa sähköposti-ilmoituksen ja voi ottaa uuden käyttäjätilin käyttöön siirtymällä asetussivun "User administration" -osioon (jonne pääsee yläpalkin käyttäjäkuvakkeen kautta) ja vaihtamalla käyttäjäroolin arvosta "disabled" johonkin [muuhun rooliin](../../install_setup/users/).

Huomaa, että uusi käyttäjä *ei* saa automaattista ilmoitusta tilinsä käyttöönotosta, joten ylläpitäjän on suositeltavaa ilmoittaa asiasta hänelle henkilökohtaisesti.
