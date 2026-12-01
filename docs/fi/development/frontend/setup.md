---
title: Frontend-kehityksen asetukset
description: Gramps Web -frontendin kehitysympäristön määrittäminen ja kehityspalvelimen käynnistäminen.
---

Tällä sivulla kuvataan frontend-kehityksen aloittamiseen tarvittavat vaiheet. 

## Edellytykset

Suositeltu kehitysympäristö käyttää Visual Studio Codea devcontainerien kanssa. Tämä lähestymistapa luo esikonfiguroidun kehitysympäristön, jossa on kaikki tarvitsemasi työkalut.

Katso [backend-kehityksen asetukset](../../backend/setup/#prerequisites) tarvittavien edellytysten osalta.

## Aloittaminen

1. Avaa [Gramps Web -frontendin repositorio](https://github.com/gramps-project/gramps-web) ja napsauta "fork"
2. Kloonaa forkattu repositoriosi paikalliselle koneellesi Gitillä
3. Avaa kloonattu repositorio Visual Studio Codessa. Kun sinua pyydetään, valitse "Reopen in Container" tai avaa komentopaletti manuaalisesti (Ctrl+Shift+P tai Cmd+Shift+P) ja valitse "Dev Containers: Rebuild and Reopen in Container".
4. Odota, että devcontainer muodostetaan ja käynnistyy. Tämä voi kestää muutaman minuutin, erityisesti ensimmäisellä kerralla.


## Frontend-kehityspalvelimen suorittaminen

Voit suorittaa frontend-kehityspalvelimen ja esikatsella muutostesi vaikutusta selaimessa käyttämällä devcontainerin ennalta määritettyjä tehtäviä.

Jotta tämä toimisi, sinun on ensin käynnistettävä [Gramps Web API -backendin](../../backend/setup/#tasks) instanssi. Helpoin tapa tehdä tämä on käyttää backendin devcontaineria ja [suorittaa "Serve Web API" -tehtävä](../../backend/setup/#tasks) erillisessä VS Code -ikkunassa.

Kun backend on käynnissä, voit suorittaa frontend-kehityspalvelimen valitsemalla komentopalettia (Ctrl+Shift+P tai Cmd+Shift+P) käyttäen "Tasks: Run Task" ja valitsemalla sitten "Serve Gramps Web frontend".

Tämä käynnistää frontend-kehityspalvelimen portissa 8001, jota voit käyttää selaimessasi osoitteessa `http://localhost:8001`. Selain latautuu automaattisesti uudelleen, kun teet muutoksia frontend-koodiin, joten näet muutostesi vaikutuksen välittömästi.
