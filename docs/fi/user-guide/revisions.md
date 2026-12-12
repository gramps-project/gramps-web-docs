---
title: Muutoshistoria
description: Kuinka tarkastelet sukupuusi kaikkien muutosten historiaa Gramps Webissä ja kumoat niitä.
---

Muutoshistoria näyttää kaikki sukupuuhun tehdyt muokkaukset.

Luettelonäkymässä muokkaukset näytetään ryhmiteltyinä ”tapahtumiksi”. Tapahtuma on yhden tai useamman Gramps-objektiin kohdistuvan lisäyksen, poiston tai muutoksen ryhmä. Esimerkiksi uuden perheen lisääminen siten, että isänä ja äitinä on kaksi olemassa olevaa henkilöä, luo tapahtuman, joka sisältää yhden lisätyn perheobjektin ja kaksi muokattua henkilöobjektia (koska ne sisältävät linkin uuteen perheobjektiin).

Luetteloa voi suodattaa päivämäärän ja käyttäjän mukaan. Käyttäjäsuodatin tulee näkyviin vasta, kun vähintään kaksi käyttäjää on tehnyt muutoksia, ja se edellyttää Gramps Web API:n versiota 3.27 tai uudempaa.

Napsauttamalla tapahtumaa avautuu tapahtuman tietonäkymä. Se sisältää luettelon yksittäisistä Gramps-objekteihin kohdistuvista lisäyksistä, poistoista ja päivityksistä.

Kun valitset yksittäisen muutoksen, näet muutetut kentät. Niiden alapuolella oleva **JSON** näyttää objektin raakamuotoisen JSON-esityksen, jossa lisäykset ja poistot on korostettu vihreällä ja punaisella. Muutosten yläpuolella olevan painikkeen avulla voit siirtyä suoraan objektin omalle sivulle.

## Yhden objektin muutokset

Jos haluat nähdä tietyn henkilön, perheen, tapahtuman tai muun objektin historian, avaa sen sivu ja siirry **Muutokset**-välilehdelle. Siinä luetellaan kaikki objektiin tehdyt muutokset uusimmasta alkaen sekä muutoksen tyyppi (lisätty, päivitetty tai poistettu), muutoksen tehnyt käyttäjä ja ajankohta. Napsauttamalla merkintää avautuu tapahtuma, johon se kuuluu, ja voit tarkastella eroa tai kumota muutoksen.

Napsauta **Näytä lisää**, jos haluat ladata vanhempia merkintöjä. Jos objektilla on erittäin pitkä historia, siinä näytetään vain viimeisimmät muutokset. Jos objektiin on tehty viimeisin muutos ennen muutoshistorian tallentamisen aloittamista, välilehdellä näytetään vain viimeisimmän muutoksen ajankohta.

:::note
Muutokset-välilehti näkyy jäsenille ja sitä korkeammille käyttäjätasoille, ja se edellyttää Gramps Web API:n versiota 3.22 tai uudempaa.
:::

## Muutoksen kumoaminen

Tapahtuman tietosivulla oleva **Kumoa**-painike mahdollistaa tapahtuman kumoamisen. Kun napsautat sitä, järjestelmä tarkistaa, voidaanko kumoaminen suorittaa ongelmitta.

**Puhdas kumoaminen** – jos mitään tapahtuman kohteena olevista objekteista ei ole muokattu sen jälkeen, kumoaminen voidaan suorittaa turvallisesti. Näkyviin tulee vahvistusikkuna, ja **Kumoa**-painikkeen napsauttaminen kumoaa tapahtuman.

**Pakottaminen vaaditaan** – jos yhtä tai useampaa kohteena olevaa objektia on muokattu myöhemmässä tapahtumassa, puhdas kumoaminen ei ole mahdollista. Valintaikkuna varoittaa, että kumoamisen pakottaminen voi johtaa tietojen epäyhtenäisyyksiin, koska kyseisistä objekteista riippuvat myöhemmät muutokset säilytetään sellaisinaan, vaikka taustalla olevat objektit palautetaan aiempaan tilaan. Voit joko peruuttaa toiminnon tai jatkaa siitä huolimatta napsauttamalla **Pakota kumoaminen**.

Molemmissa tapauksissa kumoaminen suoritetaan taustatehtävänä, ja edistymisen ilmaisin näytetään.
