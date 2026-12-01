---
title: Taustajärjestelmän kehitysympäristön määrittäminen
description: Gramps Web API:n kehitysympäristön määrittäminen Dockerilla, VS Codella ja kehityskonteilla sekä tehtävien suorittaminen ja virheenkorjaus.
---

Tällä sivulla luetellaan vaiheet, joita tarvitaan [Gramps Web API:n](https://github.com/gramps-project/gramps-web-api/) eli Gramps Webin taustajärjestelmän (palvelinkomponentin) kehittämisen aloittamiseen.


## Edellytykset

Suositeltu kehitysympäristö käyttää Visual Studio Codea ja kehityskontteja. Tällä tavalla luodaan valmiiksi määritetty kehitysympäristö, joka sisältää kaikki tarvitsemasi työkalut. Aloittamiseen tarvitset seuraavat osat:

- [Docker](https://docs.docker.com/get-docker/)
- [Visual Studio Code](https://code.visualstudio.com/), johon on asennettu [Dev Containers -laajennus](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
- [Git](https://git-scm.com)

Voit käyttää käyttöjärjestelmänä Linuxia, macOS:ää tai Windowsia.


## Aloittaminen

1. Avaa [Gramps Web API -repositorio](https://github.com/gramps-project/gramps-web-api) ja napsauta "fork"
2. Kloonaa haarautettu repositoriosi paikalliselle tietokoneellesi Gitillä
3. Avaa kloonattu repositorio Visual Studio Codessa. Kun sitä pyydetään, valitse "Reopen in Container" tai avaa komentopaletti manuaalisesti (Ctrl+Shift+P tai Cmd+Shift+P) ja valitse "Dev Containers: Rebuild and Reopen in Container".
4. Odota, että kehityskontti muodostetaan ja käynnistyy. Tämä voi kestää muutaman minuutin, erityisesti ensimmäisellä kerralla.

    **Kun Dev Container -kontin muodostaminen on onnistunut, komento palauttaa seuraavan:**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    Kontin muodostaminen uudelleen Visual Studio Codessa:

    - Jos olet kontissa, käytä komentopalettikomentoa "Rebuild in container".

    - Jos olet kansio­näkymässä (eli et ole kontissa), käytä komentopalettikomentoa "Rebuild and Reopen in Container".
    :::

## Tehtävät

Jos muokkaat vain taustajärjestelmän koodia, sinun ei välttämättä tarvitse käynnistää verkkopalvelinta – yksikkötestit käyttävät Flaskin testiasiakasta, jolla API:lle lähetettyjä pyyntöjä voidaan simuloida ilman käynnissä olevaa palvelinta.

Palvelimen suorittaminen on kuitenkin hyödyllistä, jos

- haluat kokeilla muutoksiasi oikeilla HTTP-pyynnöillä (katso [manuaaliset kyselyt](../queries/)), 
- haluat esikatsella muutosten vaikutusta koko Gramps Web -sovellukseen tai
- haluat tehdä samanaikaisesti muutoksia myös käyttöliittymään (katso [käyttöliittymän kehitysympäristön määrittäminen](../../frontend/setup/)).

Palvelimen suorittamista on yksinkertaistettu kehityskontissa ennalta määritetyillä tehtävillä. Voit suorittaa nämä tehtävät komentopalettia käyttäen (Ctrl+Shift+P tai Cmd+Shift+P) valitsemalla "Tasks: Run Task" ja valitsemalla sitten jonkin seuraavista:
- "Serve Web API" – käynnistää Flaskin kehityspalvelimen portissa 5555 virheenkorjauslokituksen ollessa käytössä
- "Start Celery worker" – käynnistää Celery-työntekijän taustatehtävien käsittelyä varten.


## Virheenkorjaus

Virheenkorjaus voi joskus olla haastavaa, erityisesti silloin, kun yrität jäljittää monimutkaista toimintaa tai tunnistaa hienovaraisia ongelmia. Tämän helpottamiseksi voit korjata virheitä sekä käynnissä olevassa API-instanssissa että yksittäisissä testitapauksissa suoraan Visual Studio Codessa.

### Gramps Web API:n virheenkorjaus

Voit korjata käynnissä olevan API:n virheitä seuraavasti:

1. Avaa Visual Studio Code ja siirry **Run and Debug** -näkymään.  
2. Valitse avattavasta valikosta **"Web API"** -määritys.  
3. Aloita virheenkorjaus.  
4. Kun lähetät pyyntöjä taustajärjestelmälle (joko manuaalisesti tai Gramps Web -käyttöliittymän kautta), suoritus pysähtyy koodiin asettamiisi keskeytyskohtiin.  
   Näin voit tarkastella muuttujia, ohjausvuota ja muita suorituksenaikaisia tietoja.

### Testitapausten virheenkorjaus

Voit korjata tietyn testitapauksen virheitä seuraavasti:

1. Avaa testitiedosto, jonka virheitä haluat korjata (esimerkiksi `test_people.py`).  
2. Avaa Visual Studio Codessa **Run and Debug** -näkymä.  
3. Valitse **"Current Test File"** -määritys.  
4. Aloita virheenkorjaus – suoritus pysähtyy kyseiseen testitiedostoon asetettuihin keskeytyskohtiin.  

Tämän määrityksen avulla voit käydä testilogiikan vaihe vaiheelta läpi, tutkia muuttujien arvoja ja ymmärtää paremmin testien epäonnistumisia tai odottamattomia tuloksia.
