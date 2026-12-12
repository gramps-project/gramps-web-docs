---
title: 'Gramps Web 26.12.0: inviti più semplici, cronologia delle modifiche più chiara'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 semplifica l'invito dei parenti, rende più facile esaminare le modifiche degli altri collaboratori e mostra una parte più ampia delle citazioni e delle note nel tuo albero genealogico.
---

Gramps Web 26.12.0 semplifica l'invito dei parenti e il lavoro collaborativo su un albero genealogico.
Puoi inviare ai nuovi utenti un link per impostare la password, esaminare le modifiche di un singolo collaboratore senza cercare tra quelle di tutti gli altri e leggere citazioni e note che in precedenza erano nascoste in Gramps Web.
Questo articolo illustra le modifiche introdotte in Gramps Web 26.12.0 e Gramps Web API 3.27.

## Invitare i parenti

Quando un parente è pronto a consultare il tuo albero genealogico, dover effettuare la registrazione e poi attendere l'approvazione può essere sufficiente a scoraggiarlo.
La [richiesta di inviti via e-mail](https://github.com/gramps-project/gramps-web/issues/842) descriveva i continui scambi necessari anche solo per permettere a qualcuno di accedere.

Ora puoi creare il suo account, scegliere il suo ruolo e inviare una [e-mail di benvenuto](../../../../../administration/users/#add-a-user-manually) dalla stessa finestra di dialogo.
Il destinatario segue il link, sceglie una password e può accedere quando preferisce, con l'accesso già approvato.
Non devi inviare una password temporanea né spiegare come usare “Password dimenticata”.

I proprietari dell'albero genealogico possono anche [collegare l'account alla scheda della persona corrispondente](../../../../../administration/users/#edit-a-user).
Se il destinatario non ha scelto una persona principale sul proprio dispositivo, Gramps Web usa quella persona, così le etichette delle relazioni e i grafici sono riferiti a lui fin dall'inizio.
Anche l'assistente AI può usare questo collegamento: il destinatario può chiedere “Chi erano i miei bisnonni?” senza dover prima spiegare chi è.
Se la persona collegata ha una foto, questa appare anche sul pulsante dell'account nella barra superiore.

Per i parenti che si ritrovano con account separati per l'accesso tramite password e tramite single sign-on, un amministratore del sito può ora [unire gli account](../../../../../administration/users/#merge-two-users), mantenendo entrambi i metodi di accesso e la relativa cronologia delle modifiche.

## Esaminare le modifiche di un altro collaboratore

![Pagina della revisione di una modifica apportata da Anna Miller a un evento di nascita: è stata aggiunta una citazione, la data è cambiata da 1852-01-23 a 1853-01-23, la descrizione è stata riscritta e il luogo è cambiato da Eureka a Great Falls](/blog/gramps-web-26-12-0/revision.png)

Una [richiesta di funzionalità](https://github.com/gramps-project/gramps-web/issues/1717) è arrivata da una persona che aiutava un familiare meno esperto a modificare il proprio albero genealogico.
Quando si verificava un errore, capire che cosa era cambiato significava aprire le revisioni una alla volta, tornare all'elenco dopo ciascuna revisione e decifrare codice JSON grezzo.

La [cronologia delle revisioni](../../../../../user-guide/revisions/) esistente presenta diversi miglioramenti a questo scopo:

- **Filtra per utente** per visualizzare solo le modifiche di quella persona.
- **Inizia da una data** per raggiungere le modifiche più vecchie senza sfogliare tutte quelle recenti.
- I **pulsanti Precedente e Successiva** permettono di passare da una revisione all'altra senza tornare all'elenco.
- Una **visualizzazione leggibile dei campi** mostra le modifiche con etichette, date formattate e link ai record a cui si fa riferimento. Il JSON grezzo rimane disponibile.

Queste funzioni semplificano la ricostruzione di una sessione di modifica e la decisione su quali modifiche correggere o annullare.

## Citazioni e note su nomi, indirizzi e altri dettagli

Gramps permette di allegare una citazione o una nota a un nome, un indirizzo o un attributo individuale, oltre che a una persona nel suo insieme.
Gran parte di queste informazioni era in precedenza invisibile in Gramps Web, anche quando era già presente nel tuo albero genealogico.

Ora puoi [visualizzarle e modificarle](../../../../../user-guide/data-model/#events) su nomi, attributi, indirizzi, collegamenti ai figli e collegamenti ai file multimediali.
Ad esempio, puoi leggere la citazione alla base di una grafia alternativa di un nome o la nota allegata al collegamento di una fotografia con una persona specifica.
Un conteggio nella riga o nel riquadro della galleria apre i dettagli; in modalità di modifica puoi aggiungerli o modificarli.

## Relazioni

Le pagine delle persone ora mostrano le relazioni derivanti dal matrimonio, come **cognata** o **suocero**, oltre alle relazioni di sangue.
Se qualcuno è sia un affine sia un parente di sangue lontano, vengono mostrate entrambe le relazioni, con quella più stretta per prima.

Anche i calcoli delle relazioni di sangue sono molto più veloci e cercano più indietro, quindi possono trovare relazioni lontane che in precedenza non venivano rilevate.
Questo è particolarmente utile per gli alberi genealogici in cui gli antenati compaiono lungo molte linee di discendenza: in questi alberi i calcoli potevano diventare molto lenti, anche per i parenti stretti.
Il grafico dei collegamenti per una [corrispondenza DNA](../../../../../user-guide/dna-matches/) presenta un miglioramento simile, che risolve i casi in cui il grafico poteva andare in timeout persino per fratelli o cugini di primo grado.

## Aiuto dall'assistente AI

Se non sai come fare qualcosa in Gramps Web, ora puoi chiedere direttamente all'[assistente AI](../../../../../user-guide/chat/#questions-about-gramps-web).
Per domande come “Come faccio a unire due persone?” o “Come posso rendere privata una persona?”, l'assistente consulta la documentazione e inserisce i link alle istruzioni utilizzate.
Tiene conto anche della versione installata e del tuo ruolo utente, compreso il fatto che una funzione debba essere abilitata dall'amministratore del server.

## Modifica ed esplorazione

- **Carica file multimediali durante la creazione di un record.** Se il documento o la foto che ti serve non è ancora nell'albero genealogico, puoi [caricarlo direttamente](../../../../../user-guide/media/) dalla nuova pagina di persona, famiglia, evento, luogo, fonte, citazione o attività. Non devi più uscire dalla pagina per caricarlo prima.
- **Modifica una nota senza lasciare il record.** In modalità di modifica, una matita su ciascuna nota nella scheda Note apre il testo per la modifica. Se la nota è allegata anche ad altri record, la finestra di dialogo ti informa che le modifiche appariranno anche lì.
- **Modifica i post del blog con lo stesso modulo usato per scriverli.** In precedenza, modificare un post significava lavorare con la relativa fonte e nota sottostante. Ora puoi modificare testo, immagini e dettagli [direttamente nel post](../../../../../user-guide/blog/). I post hanno anche una propria data, quindi correggere una storia vecchia non la sposta in cima al blog.
- **Filtra la mappa sugli antenati di una persona.** Invece di mostrare gli eventi dell'intero albero genealogico, la [mappa](../../../../../user-guide/map/#following-a-person-across-the-map) può mostrare una persona e i suoi antenati. Combina questa funzione con i filtri per data e tipo di evento per concentrarti sui luoghi e sul periodo che stai studiando.
- **Usa elenchi nidificati nelle note.** Invio continua un elenco; Tab e Maiusc+Tab aumentano e riducono il rientro degli elementi.
- **Sui monitor larghi entra più contenuto nel pannello di controllo**, con un massimo di tre colonne e una disposizione più equilibrata delle schede.
- Il **supporto iniziale per la disposizione da destra a sinistra** migliora l'interfaccia per l'ebraico e l'arabo, compreso il posizionamento della punteggiatura.
- La [ricerca esterna](../../../../../user-guide/external-search/) ora include Human Lineage e Genealogie Online, i tipi di luogo sono tradotti nell'elenco dei luoghi e i testi lunghi non rendono più le righe degli elenchi inutilmente alte.

## Anteprima del sistema di plugin per sviluppatori

Questa versione include un'anteprima sperimentale di un sistema di plugin per Gramps Web.
I plugin possono aggiungere pagine e schede al pannello di controllo senza modificare Gramps Web.
Il supporto per i plugin è disabilitato per impostazione predefinita e l'API dei plugin è ancora in fase di definizione.

Se vuoi creare un plugin, inizia dalla [documentazione dell'SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) e dal [modello iniziale](https://github.com/DavidMStraub/gramps-web-plugin-template).
Il [plugin per l'inserimento dei dati](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), che inserisce un'intera famiglia in un unico modulo, fornisce un esempio completo.
Invitiamo gli sviluppatori a provare a creare i propri plugin e a condividere commenti sull'API mentre è ancora in evoluzione.

## Note per gli amministratori

**Con la configurazione Docker standard non sono necessari passaggi aggiuntivi per l'aggiornamento.**

Le immagini di rilascio di Gramps Web 26.12.0 includono Gramps Web API 3.27, necessaria per il calcolo più veloce delle relazioni, le e-mail di benvenuto e i collegamenti tra account e persone.
Se esegui separatamente l'applicazione e l'API, aggiornale entrambe.
Il frontend ora richiede almeno Gramps Web API 3.24.
Le installazioni che non usano la migrazione automatica di Docker devono inoltre eseguire `python3 -m gramps_webapi --config <config> user migrate`.

Le e-mail di benvenuto richiedono la [configurazione della posta elettronica in uscita](../../../../../install_setup/configuration/).
Il link per la password è valido per sette giorni per impostazione predefinita; `WELCOME_LINK_EXPIRY_DAYS` modifica questo periodo.

Per rispondere alle domande su Gramps Web, l'assistente AI legge la documentazione da www.grampsweb.org.
Imposta `LLM_DOCS_URL` su una stringa vuota se il tuo server non può o non deve recuperarla.
Se una domanda raggiunge il [limite di richieste o token configurato](../../../../../install_setup/chat/#limits-per-question), l'assistente ora tenta un'ultima volta di rispondere utilizzando le informazioni già trovate, invece di interrompersi semplicemente.

## Ringraziamenti

Un grande grazie a tutti coloro che hanno contribuito con codice a questa versione, inclusi **cinque collaboratori alla loro prima contribuzione**:
[@arjanz](https://github.com/arjanz) (prima contribuzione),
[@Dheirav](https://github.com/Dheirav) (prima contribuzione),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (prima contribuzione),
[@nataliapc](https://github.com/nataliapc) (prima contribuzione),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) e
[@x4sq](https://github.com/x4sq) (prima contribuzione),
e a tutti i traduttori su [Weblate](https://hosted.weblate.org/projects/gramps-project/) che mantengono Gramps Web disponibile in così tante lingue.

## Tutte le modifiche

L'elenco completo delle modifiche, con i link a ogni pull request, è disponibile nelle note di rilascio su GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)
