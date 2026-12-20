---
title: 'Gramps Web 26.12.1: nuovi grafici dell’albero genealogico, bacheca delle attività e mappa di calore'
date: 2026-12-20
author: David Straub
description: Gramps Web 26.12.1 aggiunge un grafico delle durate di vita, un grafico a ventaglio bidirezionale, un grafico delle relazioni tra due persone, una bacheca per le attività di ricerca e una mappa di calore dei tuoi luoghi.
---

Giusto in tempo per le festività, Gramps Web 26.12.1 aggiunge diversi nuovi modi per osservare il tuo albero genealogico: le durate di vita dei tuoi antenati su un unico asse temporale, un grafico a ventaglio che include partner e figli e un grafico delle relazioni tra due persone qualsiasi.
Le attività di ricerca possono essere visualizzate su una bacheca, la mappa dispone di una mappa di calore e la pagina per la gestione degli utenti è stata ridisegnata.

## Grafici dell’albero genealogico

### Durate di vita

![Grafico delle durate di vita di Giorgio V, con barre per i suoi nonni, genitori e figli su un unico asse temporale](/blog/gramps-web-26-12-1/lifespans.png)

Il nuovo grafico delle [durate di vita](../../../../../user-guide/tree/#lifespans) mostra una persona, i suoi antenati e i suoi figli come barre su un unico asse temporale, raggruppate per generazione.
Puoi vedere a colpo d’occhio chi era in vita nello stesso periodo, ad esempio se una persona avrebbe potuto conoscere i propri bisnonni.
I matrimoni e le nascite dei figli sono indicati sulle barre, insieme all’età del genitore.
Quando una data è solo approssimativa o manca, la barra sfuma.
Questo grafico è stato realizzato da [@sharst](https://github.com/sharst).

### Grafico a ventaglio bidirezionale

![Grafico a ventaglio bidirezionale di Giorgio V, con tre generazioni di antenati disposte a ventaglio sopra di lui e sua moglie Maria di Teck e i loro figli sotto](/blog/gramps-web-26-12-1/two-way-fan-chart.png)

Ora il grafico a ventaglio può mostrare il partner e i figli di una persona sotto gli antenati.
Per attivarlo, imposta il tipo di grafico a ventaglio su **2-Way Fan Chart** nelle [preferenze del grafico](../../../../../user-guide/tree/#fan-chart).
I nomi in entrambi i tipi di grafico a ventaglio sono inoltre disposti in modo più uniforme e sono più facili da leggere.
Entrambi i miglioramenti sono stati realizzati da [@michaelarnauts](https://github.com/michaelarnauts).

### Relazioni tra due persone

![Grafo delle relazioni che collega Giorgio V e Nicola II attraverso le loro madri, le sorelle Alessandra e Dagmar di Danimarca, e i loro nonni Cristiano IX e Luisa d’Assia-Kassel](/blog/gramps-web-26-12-1/relationship.png)

Nel [grafo delle relazioni](../../../../../user-guide/tree/#relationship-graph), ora puoi scegliere una seconda persona per vedere come sono collegate le due persone.
Il grafico mostra quindi solo le persone che le collegano, attraverso legami di sangue o matrimonio, oppure solo attraverso parenti consanguinei.
Nella pagina di una persona, la relazione con la persona principale ora rimanda a questo grafico, così puoi vedere cosa si cela dietro un’etichetta come “cugino di secondo grado una volta rimosso”.

Il grafo delle relazioni è anche più facile da seguire nelle famiglie numerose: le linee parallele sono distanziate maggiormente e le linee di famiglie diverse presentano un piccolo spazio nel punto in cui si incrociano.

## Bacheca delle attività

![Bacheca delle attività con le colonne Aperte, In corso, Bloccate e Completate e attività di ricerca come “Trova l’atto di battesimo di Maria di Teck”, con tag, priorità e anzianità](/blog/gramps-web-26-12-1/task-board.png)

Le [attività di ricerca](../../../../../user-guide/tasks/#board-view) ora possono essere visualizzate su una bacheca con una colonna per ogni stato.
Trascina un’attività in un’altra colonna quando inizi a lavorarci, rimani bloccato o la completi.
L’elenco è ancora disponibile e ora raggruppa le attività per stato o priorità.
La bacheca e l’elenco raggruppato sono stati realizzati da [@Spenhouet](https://github.com/Spenhouet).

Le attività completate ora vengono nascoste 14 giorni dopo l’ultima modifica, sia nell’elenco sia nella bacheca.
Non vengono eliminate: puoi mostrarle nuovamente in qualsiasi momento oppure [modificare il numero di giorni o disattivare questa funzione](../../../../../user-guide/tasks/#hidden-done-tasks).

## Mappa di calore

![Mappa di calore dei luoghi in Inghilterra e Irlanda, con la maggior parte degli eventi intorno a Londra e Windsor, e il selettore dei livelli con le impostazioni per dimensione e intensità](/blog/gramps-web-26-12-1/heat-map.png)

In un albero di grandi dimensioni, centinaia di indicatori sulla mappa rendono difficile capire dove si è svolta la maggior parte della vita della tua famiglia.
La [mappa di calore](../../../../../user-guide/map/#heat-map) lo mostra in base al numero di eventi presenti in ogni luogo.
Funziona insieme ai filtri e al cursore temporale, così puoi seguire gli spostamenti di una famiglia nel corso dei secoli oppure osservare solo gli antenati di una persona.
La mappa di calore è stata realizzata da [@Spenhouet](https://github.com/Spenhouet).

## Gestione degli utenti

![Pagina di gestione degli utenti con un account in attesa sopra l’elenco degli utenti, mostrati con la loro foto o le iniziali, l’indirizzo e-mail, il ruolo e la persona collegata](/blog/gramps-web-26-12-1/manage-users.png)

La pagina per la [gestione degli utenti](../../../../../administration/users/) è stata ridisegnata.
I nuovi account in attesa di approvazione sono ora elencati separatamente in alto, così non devi più cercarli tra tutti gli utenti.
L’elenco mostra la persona dell’albero a cui è collegato ogni account, può essere ordinato ed è utilizzabile su un telefono.

## Altri miglioramenti

- **Opzioni dei rapporti più chiare.** Ora ogni opzione mostra il proprio nome. In precedenza, rapporti come il grafico delle statistiche mostravano lo stesso testo di aiuto accanto a diverse opzioni.
- **I nomi degli oggetti rimangono leggibili negli elenchi**, ad esempio nel pannello, quando un oggetto ha molti tag.
- **Relazioni corrette.** Gli antenati diretti, dai bisnonni in su, non vengono più etichettati anche come parenti acquisiti.
- **Le date incerte sulla cronologia** vengono ora gestite correttamente quando limiti la cronologia a un periodo.
- **Alberi molto grandi** con più di circa 330.000 oggetti possono essere nuovamente importati senza un errore dell’indice di ricerca.

## Note per gli amministratori

**Ti consigliamo di aggiornare tutti i server, perché Gramps Web API 3.27.2 include correzioni per due problemi di sicurezza:**

- Gli editor potevano usare i rapporti per leggere file immagine [al di fuori della cartella dei file multimediali](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-4vx2-pvp9-2784). I file multimediali in S3 o in altri archivi di oggetti non erano esposti. Le immagini nei [rapporti](../../../../../user-guide/reports/#running-a-report) non sono mai state ufficialmente supportate e le opzioni relative alle immagini sono state rimosse.
- I file HTML caricati potevano [eseguire script nel browser](https://github.com/gramps-project/gramps-web-api/security/advisories/GHSA-7v6r-9v3h-2jcc) di un utente che li apriva. I file HTML e le immagini SVG ora vengono scaricati invece di essere aperti.

Con la configurazione Docker standard non sono necessari passaggi aggiuntivi per l’aggiornamento. Se esegui separatamente l’app e l’API, aggiorna entrambi.

## Grazie

Un grande grazie a tutte le persone che hanno contribuito con codice a questa versione:
[@jat255](https://github.com/jat255) (primo contributo),
[@michaelarnauts](https://github.com/michaelarnauts) (primo contributo),
[@sharst](https://github.com/sharst) e
[@Spenhouet](https://github.com/Spenhouet) (primo contributo),
e a tutti i traduttori su [Weblate](https://hosted.weblate.org/projects/gramps-project/) che rendono Gramps Web disponibile in così tante lingue.

## Tutte le modifiche

L’elenco completo delle modifiche, con i link a ogni pull request, si trova nelle [note di rilascio su GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.1).
