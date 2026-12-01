---
title: Gramps Webin käyttö Y-DNA-analyysiin
description: Miten Gramps Web määrittää henkilön Y-DNA-haploryhmän raakojen SNP-tietojen perusteella ja näyttää hänen isälinjansa Y-kromosomipuussa.
---

:::note[Huomautus]
Tämä ominaisuus edellyttää Gramps Web API:n versiota 3.3.0 tai uudempaa ja Gramps Web -käyttöliittymän versiota 25.9.0 tai uudempaa.
:::

Gramps Webin Y-DNA-näkymä voi käyttää Y-kromosomin raakoja yhden nukleotidin polymorfismien (SNP) tietoja määrittääkseen henkilön todennäköisimmän Y-DNA-haploryhmän ja näyttääkseen johdetut esi-isät ihmisen Y-kromosomipuussa sekä ajoitusarviot.

## Y-DNA:n SNP-tietojen hankkiminen ja tallentaminen

Y-DNA:n SNP-tietojen hankkimiseksi sinun on teetettävä Y-DNA-testi geneettisiä testejä tarjoavalla palvelulla. Tulos esitetään mutaatiojoukkona (esimerkiksi `R-BY44535`), jossa jokainen mutaatio tunnistetaan merkkijonolla ja `+`- tai `-`-merkillä, joka osoittaa, onko mutaatio olemassa vai ei. Gramps Web odottaa, että kaikkien testattujen SNP:iden merkkijono muodossa `SNP1+, SNP2-, SNP3+,...` tallennetaan henkilön attribuuttiin, jonka mukautettu tyyppi on `Y-DNA` (kirjainkoko merkitsee). Voit joko luoda tämän attribuutin manuaalisesti Gramps Webissä tai Gramps Desktopissa tai siirtyä Gramps Webin Y-DNA-näkymään, napsauttaa sinistä ”Lisää”-painiketta, valita henkilön, jolle haluat lisätä tiedot, ja liittää SNP-merkkijonon. Joka tapauksessa tiedot tallennetaan henkilön attribuuttina Gramps-tietokantaan.

[Katso alta](#instructions-for-obtaining-snp-data-from-testing-services) ohjeet SNP-tietojen hankkimiseen eri testauspalveluista.

## Miten se toimii

Kun henkilöllä on SNP-tiedot sisältävä `Y-DNA`-attribuutti, Gramps Web käyttää avoimen lähdekoodin [yclade](https://github.com/DavidMStraub/yclade)-Python-kirjastoa määrittääkseen henkilön todennäköisimmän sijainnin ihmisen Y-kromosomipuussa. Puun on luonut [YFull](https://www.yfull.com/)-projekti kymmenientuhansien Y-DNA-testien perusteella. Huomaa, että Gramps Web käyttää paikallista kopiota YFullin puusta, joten tietoja ei lähetetä kolmansille osapuolille.

Puu käydään läpi juuresta lehtiin, ja jokaisessa solmussa kyseiseen solmuun liittyviä SNP:itä verrataan henkilön positiivisesti ja negatiivisesti testattuihin SNP:ihin, minkä jälkeen seurataan asianmukaista haaraa.

Lopputulos on peräkkäinen joukko kladeja puun juuresta ([Y-kromosomaalinen ”Aatami”](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) johdetuimpaan kladiin, joka on henkilön SNP-tietojen kanssa yhteensopiva. Jokaisella kladilla on arvioitu ikä, joka perustuu YFull-tietokannassa kyseiseen kladiin kuuluvien näytteiden ikiin.

Koska Y-kromosomit periytyvät isältä pojalle, tämä peräkkäisyys vastaa otetta henkilön isälinjaisesta esipolvesta.

## Tulosten tulkitseminen

Tärkein tieto on henkilön todennäköisin haploryhmä, joka näytetään sivun yläosassa. Nimi on linkitetty vastaavalle sivulle [YFull](https://www.yfull.com/)-verkkosivustolla. Sivulla on lisätietoja, kuten kyseiseen haploryhmään kuuluvien testattujen näytteiden alkuperämaa.

Gramps Webissä näkyvässä isälinjan esipolvipuussa testatun henkilön yläpuolella suoraan oleva laatikko on kaikkien henkilön haploryhmään kuuluvien testattujen näytteiden viimeisin yhteinen esi-isä (MRCA). Tälle esi-isälle näytetty päivämäärä on hänen arvioitu likimääräinen syntymäaikansa. Hänen yläpuolellaan oleva esi-isä on se esi-isä, jonka kohdalla tämän haploryhmän määrittävä mutaatio ilmaantui ensimmäisen kerran.

Y-kromosomien hitaan mutaationopeuden vuoksi MRCA voi olla satojen vuosien takana. Harvinaisissa haploryhmissä (eli haploryhmissä, joista on tähän mennessä testattu vain vähän ihmisiä) se voi olla jopa tuhansien vuosien takana.

MRCA:n ja testatun henkilön välillä kaavio näyttää isälinjan niin pitkälle kuin se on puussasi dokumentoitu: isän, hänen isänsä ja niin edelleen, vanhimmasta alkaen. Vanhimman dokumentoidun esi-isän yläpuolella oleva katkoviiva edustaa dokumentoimattomia sukupolvia, ja niiden lukumäärästä esitetään arvio. Seurannassa ovat vain biologiset isät – linja päättyy adoptioisään tai isäpuoleen, koska he eivät ole periyttäneet Y-kromosomia. Avaa henkilön sivu napsauttamalla linjassa olevaa henkilöä.

Kunkin kladilaatikon kuvake avaa kyseisen kladin YFull-verkkosivustolla.

## Yksityiset Y-DNA-tiedot

Y-DNA-tietojen lisäämiseen ja muokkaamiseen tarkoitetuissa valintaikkunoissa on **Yksityinen**-kytkin. Yksityiset Y-DNA-tiedot piilotetaan käyttäjiltä, jotka eivät voi tarkastella yksityisiä tietueita. Katso [Yksityiset tietueet](../privacy/).


## Ohjeet SNP-tietojen hankkimiseen testauspalveluista

### [YSEQ](https://www.yseq.net/)

Kun olet kirjautunut sisään ”Oma tili” -osioon, siirry kohtaan ”Omat tulokset / Näytä alleelini” ja navigoi sivun alareunaan. Tekstikenttä ” Alleeliluettelo tiivis” on lisätty erityisesti Gramps Webiä varten, ja sen sisältö on täsmälleen oikeassa muodossa liitettäväksi `Y-DNA`-attribuuttiin.
