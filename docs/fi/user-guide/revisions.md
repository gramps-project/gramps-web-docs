---
title: Muutoshistoria
description: Näin voit tarkastella sukupuusi kaikkien muutosten historiaa Gramps Webissä ja kumota muutoksia.
---

Muutoshistoria näyttää kaikki sukupuuhun tehdyt muokkaukset.

Luettelonäkymässä muokkaukset on ryhmitelty ”tapahtumiksi”. Tapahtuma on yhden tai useamman Gramps-objektin lisäysten, poistojen tai muutosten ryhmä. Esimerkiksi uuden perheen lisääminen siten, että kaksi olemassa olevaa henkilöä merkitään isäksi ja äidiksi, luo tapahtuman, joka sisältää yhden lisätyn perheobjektin ja kaksi muokattua henkilöobjektia (koska ne sisältävät linkin uuteen perheobjektiin).

Kun napsautat tapahtumaa, tapahtuman tietonäkymä avautuu. Se sisältää luettelon Gramps-objektikohtaisista lisäyksistä, poistoista ja päivityksistä.

Kun valitset yksittäisen muutoksen, näkyviin tulee Gramps-objektin raakamuotoinen JSON-esitys, jossa lisäykset ja poistot on korostettu vastaavasti vihreällä ja punaisella. Muutosvertailun yläpuolella oleva painike vie sinut suoraan objektin omalle sivulle.

## Yhden objektin muutokset

Jos haluat nähdä tietyn henkilön, perheen, tapahtuman tai muun objektin historian, avaa sen sivu ja siirry **Muutokset**-välilehdelle. Siinä luetellaan kaikki objektiin tehdyt muutokset uusimmasta alkaen sekä muutoksen tyyppi (lisätty, päivitetty tai poistettu), muutoksen tehnyt käyttäjä ja ajankohta. Kun napsautat merkintää, näkyviin tulee tapahtuma, johon se kuuluu, ja voit tarkastella muutosvertailua tai kumota muutoksen.

Lataa vanhempia merkintöjä napsauttamalla **Näytä lisää**. Jos objektilla on hyvin pitkä historia, näkyviin näytetään vain viimeisimmät muutokset. Jos objektiin on tehty viimeksi muutos ennen muutoshistorian tallennuksen aloittamista, välilehdellä näkyy vain viimeisimmän muutoksen ajankohta.

:::note
Muutokset-välilehti näkyy jäsenille ja sitä korkeammilla käyttöoikeustasoilla, ja se edellyttää Gramps Web API:n versiota 3.22 tai uudempaa.
:::

## Muutoksen kumoaminen

Tapahtuman tietosivulla oleva **Kumoa**-painike mahdollistaa tapahtuman kumoamisen. Kun napsautat sitä, järjestelmä tarkistaa, voidaanko kumoaminen suorittaa ongelmitta.

**Kumoaminen onnistuu ongelmitta** – jos mitään tapahtuman kohteena olevista objekteista ei ole muokattu sen jälkeen, kumoaminen voidaan suorittaa ilman riskiä. Näkyviin tulee vahvistusikkuna, ja kun napsautat **Kumoa**, tapahtuma kumotaan.

**Pakottaminen vaaditaan** – jos yhtä tai useampaa kohteena olevaa objektia on muokattu myöhemmässä tapahtumassa, kumoaminen ei onnistu ongelmitta. Valintaikkuna varoittaa, että kumoamisen pakottaminen voi aiheuttaa tietojen epäjohdonmukaisuuksia, koska kyseisistä objekteista riippuvat myöhemmät muutokset säilytetään sellaisinaan, vaikka niiden perustana olevat objektit palautetaan aiempaan tilaan. Voit tällöin joko peruuttaa toiminnon tai jatkaa napsauttamalla **Pakota kumoaminen**.

Molemmissa tapauksissa kumoaminen suoritetaan taustatehtävänä, ja näkyviin tulee edistymisen ilmaisin.
