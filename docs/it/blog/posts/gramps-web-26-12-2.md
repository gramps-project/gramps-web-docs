---
title: 'Gramps Web 26.12.2: plugin per tutti e uno sguardo al 2026'
date: 2026-12-31
author: David Straub
description: Gramps Web 26.12.2 attiva i plugin per impostazione predefinita e aggiunge una scelta di formati per le date. Inoltre, ripercorriamo il 2026 e guardiamo avanti a Gramps 6.1.
---

L'ultima versione dell'anno (promesso!) attiva i **plugin** per tutti e ti permette di scegliere **come visualizzare le date**.
È anche un buon momento per ripercorrere il 2026.

## Uno sguardo al 2026

La comunità di Gramps Web è cresciuta molto nel 2026.
**58 persone hanno contribuito al codice**, il triplo rispetto all'anno precedente, e **circa 70 persone hanno lavorato alle traduzioni**, in più di 35 lingue e varianti regionali.
**Più di 900 pull request** sono state integrate nell'app e nel suo server, rispetto a poco meno di 200 nel 2025.

Ci sono due motivi principali per questa crescita.
Uno è che sempre più persone usano Gramps Web e alcune di loro iniziano a migliorarlo.
L'altro è l'**IA**.
Gli assistenti di programmazione hanno cambiato il modo in cui molti di noi lavorano su Gramps Web e hanno reso molto più facile iniziare, anche per chi non aveva mai lavorato con il codice prima.

Ciò che abbiamo costruito insieme quest'anno si può vedere in tutta l'app.
Ora puoi [annullare le modifiche](../../../../../user-guide/revisions/#undoing-a-revision) al tuo albero, i [grafici dell'albero genealogico](../../../../../user-guide/tree/) e la [mappa](../../../../../user-guide/map/) sono stati migliorati in molti modi, [Gramps Web Sync](../../../../../administration/sync/) ha una nuova interfaccia e un server inattivo richiede circa un terzo della memoria che usava prima.
Anche l'[assistente IA](../../../../../user-guide/chat/) nell'app ha imparato molto: ora può proporre modifiche al tuo albero, leggere scansioni e schermate e spiegarti come usare Gramps Web.

E oggi, alla vigilia di Capodanno, Gramps Web ha raggiunto **2.000 stelle su GitHub**.
È un traguardo per tutti noi: per chi scrive codice, traduce, segnala bug, risponde alle domande nel forum o parla ad altri di Gramps Web.
Possiamo essere orgogliosi di ciò che abbiamo ottenuto insieme!

## Plugin

I plugin **aggiungono funzionalità a Gramps Web** senza modificare Gramps Web stesso.
Sono stati introdotti come anteprima per gli sviluppatori nella versione 26.12.0.
A partire da questa versione, **i proprietari degli alberi possono installarli** senza che l'amministratore del server debba prima attivarli.
Se non ne installi nessuno, non cambia nulla.

### Perché i plugin?

Con una comunità in crescita arrivano più idee di quante ne possa contenere una sola app.
Molte sono ottime per alcuni utenti, ma ogni funzionalità di Gramps Web deve anche essere mantenuta, tradotta e compresa da tutti gli altri.

I plugin fanno spazio a queste idee.
I loro sviluppatori decidono cosa fa un plugin e quando rilasciare una nuova versione, occupandosi direttamente della sua gestione.
E tu hai la possibilità di scegliere: un plugin con un altro tipo di grafico o un modo diverso di inserire i dati è disponibile solo per chi lo desidera.

### Usare i plugin

I plugin possono aggiungere nuove **pagine**, **schede del pannello**, **grafici dell'albero genealogico** o **sezioni** nelle pagine di persone, luoghi e altri oggetti.
La [lista dei plugin](../../../../../plugins/) mostra ciò che è già disponibile e prevediamo che cresca nei prossimi mesi.

I proprietari degli alberi possono installare i plugin in **Impostazioni > Plugin**, dopodiché ogni utente decide se caricarli.
Un plugin può leggere e modificare tutto ciò che puoi leggere e modificare tu, quindi [leggi queste informazioni prima di installarne uno](../../../../../administration/plugins/#before-you-install-a-plugin).

### Per gli sviluppatori

I grafici e le sezioni nelle pagine degli oggetti sono nuovi in questa versione.
I plugin ora possono anche memorizzare impostazioni, mostrare immagini dall'albero e permettere agli utenti di scegliere una persona o un altro oggetto nella stessa finestra di dialogo del resto dell'app.
Per scriverne uno, inizia dalla [guida per gli sviluppatori](../../../../../development/plugins/).
L'interfaccia dei plugin può ancora cambiare, quindi potresti dover adattare il tuo plugin a una nuova versione di Gramps Web.

### Cosa succederà

Estenderemo ciò che i plugin possono fare, in base alle esigenze dei loro sviluppatori.
Esamineremo inoltre regolarmente se un plugin debba diventare parte di Gramps Web.
Soprattutto, non vediamo l'ora di conoscere le tue idee!
Se ne hai una o stai lavorando a un plugin, condividila nel [forum](https://gramps.discourse.group/c/gramps-web/28).

## Nuove funzionalità e miglioramenti

### Indicatori più grandi per i luoghi con più eventi

![Mappa degli Stati Uniti orientali e centrali con indicatori piccoli e grandi, il più grande a sud-ovest di Chicago](/blog/gramps-web-26-12-2/map-markers.png)

Sulla mappa, la dimensione di un [indicatore](../../../../../user-guide/map/#place-markers) ora mostra quanti eventi si sono svolti in quel luogo, così i luoghi più importanti per la tua famiglia risaltano.
Come per la mappa di calore, vengono conteggiati solo gli eventi che corrispondono ai filtri e al cursore temporale.
Questo contributo è di [@ehochwald](https://github.com/ehochwald).

### Altre modifiche

- **Formato della data.** Ora puoi scegliere [come visualizzare le date](../../../../../user-guide/settings/#date-format), ad esempio con il nome del mese o nell'ordine comune nel tuo Paese. Contributo di [@Nazivon](https://github.com/Nazivon).
- **I collegamenti a una pagina funzionano quando hai effettuato la disconnessione.** Se un parente ti invia un collegamento a una persona o a una foto, dopo aver effettuato l'accesso raggiungi direttamente quella pagina, invece della home page. Contributo di [@kjiwa](https://github.com/kjiwa).
- **Citazioni e note per le associazioni.** Le associazioni tra persone ora possono avere citazioni e note proprie, così come il collegamento tra una fonte e un repository può avere note proprie. Le schede **Citazioni** e **Note** ora elencano anche quelle associate a nomi, attributi e altre parti di un record. Se rimuovi una di queste parti, ti viene mostrato cosa verrebbe eliminato insieme a essa. Contributo di [@petermgrund](https://github.com/petermgrund).
- **Invitare i parenti.** Quando [crei un account](../../../../../administration/users/#invite-users) per qualcuno, puoi selezionare direttamente chi è nell'albero. Quella persona sarà quindi la sua persona principale fin dal primo accesso.
- **Nomi completi dei luoghi negli elenchi.** Gli elenchi di persone, famiglie ed eventi mostrano il nome completo del luogo, così puoi distinguere i luoghi con lo stesso nome. Contributo di [@Goldloli](https://github.com/Goldloli).
- **Risultati di ricerca più rapidi**, soprattutto per le persone con molti eventi e parenti.
- **La rimozione di un genitore o di un figlio** dalla pagina di una persona ora aggiorna anche la famiglia. In precedenza, la famiglia conservava la propria parte del collegamento. Contributo di [@akysil](https://github.com/akysil).

## Uno sguardo al futuro: Gramps 6.1

È stata rilasciata la prima release candidate di [Gramps 6.1](https://github.com/gramps-project/gramps/releases/tag/v6.1.0-rc1) e una delle prossime versioni di Gramps Web sarà basata su di essa.
L'aggiornamento a quella versione **richiederà una migrazione del database**. Condivideremo i dettagli in anticipo.

## Note per gli amministratori

**Ti consigliamo di effettuare l'aggiornamento**, poiché il componente server, l'API di Gramps Web, include una correzione di sicurezza a partire dalla versione 3.27.3.
Con la configurazione Docker standard non sono necessari passaggi aggiuntivi per l'aggiornamento.
Se esegui separatamente l'app e l'API, aggiorna entrambi.

**I plugin sono ora attivati per impostazione predefinita**, ma nessuno viene installato finché un proprietario di un albero non ne installa uno.
Per disattivarli per l'intero server, imposta [`pluginsEnabled`](../../../../../install_setup/frontend-config/#plugins) su `false`.
Se il tuo server web invia un Content Security Policy, deve consentire i plugin, come descritto in quella pagina.

## Grazie

Un grande grazie a tutte le persone che hanno contribuito con codice a questa versione:
[@akysil](https://github.com/akysil) (primo contributo),
[@andrew-blake](https://github.com/andrew-blake) (primo contributo),
[@ehochwald](https://github.com/ehochwald) (primo contributo),
[@Goldloli](https://github.com/Goldloli) (primo contributo),
[@graydeon](https://github.com/graydeon),
[@Kelpy2004](https://github.com/Kelpy2004) (primo contributo),
[@kjiwa](https://github.com/kjiwa),
[@MichaelErmer](https://github.com/MichaelErmer) (primo contributo),
[@Nazivon](https://github.com/Nazivon) e
[@petermgrund](https://github.com/petermgrund),
e a tutti i traduttori su [Weblate](https://hosted.weblate.org/projects/gramps-project/).

Buon anno!

## Tutte le modifiche

L'elenco completo delle modifiche, con i collegamenti a ogni pull request, è disponibile nelle [note di rilascio su GitHub](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.2).
