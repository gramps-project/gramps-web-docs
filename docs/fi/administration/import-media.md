---
title: Mediatiedostojen tuonti
description: Kuinka tuontiin kuuluvan sukupuun mediatiedostot ladataan Gramps Webiin ZIP-tiedostona ja kuinka tiedostot yhdistetään mediaobjekteihin.
---

Jos olet [tuonut sukupuun](../import/) ja sinun täytyy ladata siihen liittyvät mediatiedostot, käytä [Tuonti-sivulla](../import/) sukupuun tuonnin alapuolella olevaa toimintoa **Tuo mediatiedostot**. Se odottaa ZIP-tiedostoa, joka sisältää puuttuvat mediatiedostot. Lataaminen on mahdollista vasta, kun puu sisältää mediaobjekteja, koska tiedostot yhdistetään olemassa oleviin mediaobjekteihin – sukupuutiedosto viittaa vain mediatiedostoihinsa, joten tuo se ensin.

Tiedostot yhdistetään puusi mediaobjekteihin jommallakummalla seuraavista tavoista:

- **Tarkistussumman perusteella.** Mediaobjekteille, joilla on tarkistussumma – kuten Gramps Desktopista tuotujen puiden tapauksessa – käytetään tiedostoa, jolla on vastaava tarkistussumma, riippumatta sen nimestä tai ZIP-tiedoston kansiorakenteesta. Tämä toimii vain, jos Gramps-tietokannan tarkistussummat ovat oikein, minkä tarkistus- ja korjaustyökalun suorittaminen varmistaa.
- **Polun tai tiedostonimen perusteella.** Mediaobjektit, joilla ei ole tarkistussummaa – kuten yleensä GEDCOM-tuonnin jälkeen – yhdistetään mediaobjektiin tallennetun suhteellisen polun perusteella. Jos millään ZIP-tiedoston tiedostolla ei ole kyseistä polkua, tiedostot yhdistetään pelkän tiedostonimen perusteella kirjainkoosta riippumatta (Gramps Web API 3.26:sta alkaen). Tämä toimii myös muiden ohjelmien käyttämillä absoluuttisilla poluilla, kuten `C:\Users\...\Family\grandpa.jpg`, joten voit yksinkertaisesti lisätä kaikki tiedostot ZIP-tiedostoon. Tiedostonimeä käytetään vain, jos se on yksilöllinen sekä ZIP-tiedostossa että niiden mediaobjektien joukossa, joilta tiedosto vielä puuttuu.

Latauksen jälkeen tuloksesta käy ilmi, kuinka monelle mediaobjektille tiedosto löytyi, ja siinä luetellaan ne mediaobjektit, joille ZIP-tiedostosta ei löytynyt tiedostoa, sekä niiden Gramps-tunnus ja tallennettu polku. Etsi puuttuvat tiedostot tämän luettelon avulla ja lataa sitten toinen ZIP-tiedosto, joka sisältää vain nämä tiedostot – palvelimella jo oleviin tiedostoihin ei tehdä muutoksia.

Jos useilla mediaobjekteilla on sama tiedostonimi eri kansioissa, tiedostonimen perusteella yhdistäminen ei toimi niiden kohdalla. Luo joko tallennettujen polkujen mukainen kansiorakenne uudelleen ZIP-tiedostoon tai tuo kaikki ensin Gramps Desktopiin, jossa on enemmän vaihtoehtoja olemassa olevien mediatiedostojen liittämiseen tuotuun puuhun, ja siirry sitten Gramps Webiin kohdassa [Siirtyminen Gramps Desktopista](../import/#coming-from-gramps-desktop) kuvatulla tavalla.

## Mediatiedoston tila

[Hallinta-asetusten](../settings/) **Tiedot**-osiossa näytetään:

- Puun mediaobjektien kokonaismäärä ja se, puuttuuko joiltakin tarkistussumma
- Niiden mediaobjektien määrä, joiden liitetty tiedosto puuttuu palvelimelta

Vihreä valintamerkki tarkoittaa, että kaikki on kunnossa. Jos ongelmia havaitaan, näytetään linkit ongelmallisiin objekteihin. Puuttuvia tarkistussummia esiintyy yleensä silloin, kun tiedot on tuotu GEDCOM-muodon kaltaisesta muodosta, joka sisältää viittauksia mediatiedostoihin mutta ei itse tiedostoja. Puuttuvat tiedostot voidaan ladata edellä kuvatulla tavalla.
