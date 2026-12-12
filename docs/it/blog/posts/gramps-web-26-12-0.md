---
title: 'Gramps Web 26.12.0: inviti più semplici, cronologia delle modifiche più chiara'
date: 2026-12-12
author: David Straub
description: Gramps Web 26.12.0 semplifica l'invito dei parenti, rende più facile esaminare le modifiche degli altri collaboratori e mostra più citazioni e note nel tuo albero.
---

Gramps Web 26.12.0 rende più semplice invitare i parenti e lavorare insieme su un albero.
Puoi inviare ai nuovi utenti un link per impostare la password, esaminare le modifiche di un collaboratore senza cercare tra quelle di tutti gli altri e leggere citazioni e note che prima erano nascoste in Gramps Web.
Questo post illustra le modifiche apportate a Gramps Web 26.12.0 e a Gramps Web API 3.27.

## Invitare i parenti

Quando un parente è pronto a consultare il tuo albero, dover effettuare la registrazione e poi attendere l'approvazione può essere sufficiente a scoraggiarlo.
La richiesta di inviti tramite e-mail descriveva il continuo scambio di messaggi necessario solo per consentire a qualcuno di accedere.

Ora puoi creare il suo account, scegliere il suo ruolo e inviare un'[e-mail di benvenuto](../../../../../administration/users/#add-a-user-manually) dalla stessa finestra di dialogo.
Il parente segue il link, sceglie una password e può accedere quando preferisce, con l'accesso già approvato.
Non devi inviare una password temporanea né spiegare come usare “Password dimenticata”.

I proprietari dell'albero possono anche [collegare l'account al record della persona corrispondente al parente](../../../../../administration/users/#edit-a-user).
Se il parente non ha scelto una persona principale sul proprio dispositivo, Gramps Web usa quella persona, perciò le etichette delle relazioni e i grafici sono riferiti a lei fin dall'inizio.
Anche l'assistente AI può usare il collegamento: il parente può chiedere “Chi erano i miei bisnonni?” senza dover prima spiegare chi è.
Se la persona collegata ha una foto, questa appare anche sul pulsante dell'account nella barra superiore.

Per i parenti che si sono ritrovati con account separati per l'accesso tramite password e tramite single sign-on, un amministratore del sito può ora [unire gli account](../../../../../administration/users/#merge-two-users), mantenendo entrambi i metodi di accesso e la relativa cronologia delle modifiche.

## Esaminare le modifiche di un altro collaboratore

![Pagina della revisione di una modifica di Anna Miller a un evento di nascita: è stata aggiunta una citazione, la data è cambiata da 1852-01-23 a 1853-01-23, la descrizione è stata riscritta e il luogo è cambiato da Eureka a Great Falls](/blog/gramps-web-26-12-0/revision.png)

Una richiesta di funzionalità è arrivata da una persona che aiutava un familiare meno esperto a modificare il proprio albero.
Quando si verificava un errore, capire cosa fosse cambiato significava aprire le revisioni una per una, tornare all'elenco dopo ciascuna revisione e decifrare il JSON grezzo.

La [cronologia delle revisioni](../../../../../user-guide/revisions/) esistente presenta diversi miglioramenti a questo scopo:

- **Filtra per utente** per visualizzare solo le modifiche di quella persona.
- **Inizia da una data** per raggiungere le modifiche più vecchie senza scorrere tutte quelle recenti.
- **I pulsanti Precedente e Successiva** ti permettono di passare da una revisione all'altra senza tornare all'elenco.
- **Una visualizzazione leggibile dei campi** mostra le modifiche con etichette, date formattate e link ai record a cui si fa riferimento. Il JSON grezzo rimane disponibile.

Queste funzioni rendono più semplice ricostruire una sessione di modifica e decidere quali modifiche correggere o annullare.

## Citazioni e note su nomi, indirizzi e altri dettagli

Gramps ti permette di allegare una citazione o una nota a un singolo nome, indirizzo o attributo, oltre che a una persona nel suo insieme.
Gran parte di queste informazioni era prima invisibile in Gramps Web, anche quando era già presente nel tuo albero.

Ora puoi [visualizzarle e modificarle](../../../../../user-guide/data-model/#events) nei nomi, negli attributi, negli indirizzi, nei collegamenti ai figli e nei collegamenti ai media.
Per esempio, puoi leggere la citazione alla base di un'ortografia alternativa di un nome o la nota allegata al collegamento di una fotografia a una determinata persona.
Un conteggio sulla riga o sulla scheda della galleria apre i dettagli; in modalità di modifica puoi aggiungerli o modificarli.

## Relazioni

Le pagine delle persone ora mostrano le relazioni dovute al matrimonio, come **cognata** o **suocero**, oltre alle relazioni di sangue.
Se una persona è sia un affine sia un parente di sangue lontano, vengono mostrate entrambe le relazioni, con quella più stretta per prima.

Anche i calcoli delle relazioni di sangue sono molto più veloci e risalgono più indietro nel tempo, quindi possono trovare relazioni lontane che prima non venivano rilevate.
Questo è particolarmente utile per gli alberi in cui gli antenati compaiono lungo molte linee di discendenza: in questi alberi i calcoli potevano diventare molto lenti, persino per i parenti stretti.
Il grafico dei collegamenti per una [corrispondenza DNA](../../../../../user-guide/dna-matches/) presenta un miglioramento simile, che risolve i casi in cui il grafico poteva andare in timeout persino per fratelli o cugini di primo grado.

## Aiuto dall'assistente AI

Se non sai come fare qualcosa in Gramps Web, ora puoi chiedere direttamente all'[assistente AI](../../../../../user-guide/chat/#questions-about-gramps-web).
Per domande come “Come faccio a unire due persone?” o “Come posso rendere privata una persona?”, l'assistente consulta la documentazione e fornisce i link alle istruzioni utilizzate.
Tiene conto anche della versione installata e del ruolo dell'utente, compreso il fatto che una funzionalità debba essere abilitata dall'amministratore del server.

## Modifica ed esplorazione

- **Carica i media durante la creazione di un record.** Se il documento o la foto che ti serve non è ancora nell'albero, puoi [caricarlo direttamente](../../../../../user-guide/media/) dalla nuova pagina di persona, famiglia, evento, luogo, fonte, citazione o attività. Non devi più lasciare la pagina per caricarlo prima.
- **Modifica una nota senza lasciare il record.** In modalità di modifica, una matita su ogni nota nella scheda Note apre il testo per la modifica. Se la nota è allegata anche ad altri record, la finestra di dialogo ti informa che le modifiche appariranno anche lì.
- **Modifica i post del blog con lo stesso modulo usato per scriverli.** In precedenza, modificare un post significava lavorare con la fonte e la nota sottostanti. Ora puoi modificare il testo, le immagini e i dettagli [direttamente nel post](../../../../../user-guide/blog/). I post hanno anche una data propria, quindi correggere una storia vecchia non la sposta in cima al blog.
- **Filtra la mappa sugli antenati di una persona.** Invece di mostrare gli eventi dell'intero albero, la [mappa](../../../../../user-guide/map/#following-a-person-across-the-map) può mostrare una persona e i suoi antenati. Combina questa funzione con i filtri per data e tipo di evento per concentrarti sui luoghi e sul periodo che stai studiando.
- **Usa elenchi nidificati nelle note.** Invio continua un elenco; Tab e Maiusc+Tab aumentano e riducono il rientro degli elementi.
- **Sui monitor ampi entra più contenuto nel pannello**, con un massimo di tre colonne e una disposizione più equilibrata delle schede.
- **Il supporto iniziale per la disposizione da destra a sinistra** migliora l'interfaccia per l'ebraico e l'arabo, compreso il posizionamento della punteggiatura.
- La [ricerca esterna](../../../../../user-guide/external-search/) ora include Human Lineage e Genealogie Online, i tipi di luogo sono tradotti nell'elenco dei luoghi e i testi lunghi non rendono più inutilmente alte le righe degli elenchi.

## Anteprima del sistema di plugin per sviluppatori

Questa versione include un'anteprima sperimentale di un sistema di plugin per Gramps Web.
I plugin possono aggiungere pagine e schede al pannello senza modificare Gramps Web.
Il supporto dei plugin è disabilitato per impostazione predefinita e l'API dei plugin è ancora in fase di definizione.

Se vuoi creare un plugin, inizia dalla [documentazione dell'SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) e dal [modello iniziale](https://github.com/DavidMStraub/gramps-web-plugin-template).
Il [plugin di inserimento dati](https://github.com/DavidMStraub/gramps-web-plugin-data-entry), che inserisce un'intera famiglia in un unico modulo, offre un esempio completo.
Invitiamo gli sviluppatori a provare a creare i propri plugin e a condividere feedback sull'API mentre è ancora in evoluzione.

## Note per gli amministratori

**Con la configurazione Docker standard non sono necessari passaggi aggiuntivi per l'aggiornamento.**

Le immagini di rilascio di Gramps Web 26.12.0 includono Gramps Web API 3.27, necessaria per il calcolo più veloce delle relazioni, le e-mail di benvenuto e i collegamenti tra account e persone.
Se esegui separatamente l'app e l'API, aggiornale entrambe.
Il frontend ora richiede almeno Gramps Web API 3.24.
Le installazioni che non usano la migrazione automatica di Docker devono inoltre eseguire `python3 -m gramps_webapi --config <config> user migrate`.

Le e-mail di benvenuto richiedono la [configurazione dell'e-mail in uscita](../../../../../install_setup/configuration/).
Il link per la password è valido per impostazione predefinita per sette giorni; `WELCOME_LINK_EXPIRY_DAYS` modifica questo periodo.

Per rispondere alle domande su Gramps Web, l'assistente AI legge la documentazione da www.grampsweb.org.
Imposta `LLM_DOCS_URL` su una stringa vuota se il tuo server non può o non deve recuperarla.
Se una domanda raggiunge il [limite configurato di richieste o token](../../../../../install_setup/chat/#limits-per-question), l'assistente ora tenta un'ultima volta di rispondere usando le informazioni già trovate, invece di interrompersi semplicemente.

## Grazie

Un grande grazie a tutte le persone che hanno contribuito con codice a questa versione, incluse **cinque persone al loro primo contributo**:
[@arjanz](https://github.com/arjanz) (primo contributo),
[@Dheirav](https://github.com/Dheirav) (primo contributo),
[@indykoning](https://github.com/indykoning),
[@maslianok](https://github.com/maslianok) (primo contributo),
[@nataliapc](https://github.com/nataliapc) (primo contributo),
[@Nazivon](https://github.com/Nazivon),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) e
[@x4sq](https://github.com/x4sq) (primo contributo),
e a tutte le persone che traducono su [Weblate](https://hosted.weblate.org/projects/gramps-project/) e mantengono Gramps Web disponibile in così tante lingue.

## Tutte le modifiche

L'elenco completo delle modifiche, con i link a ogni pull request, è disponibile nelle note di rilascio su GitHub:

- Gramps Web [26.12.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.12.0)
- Gramps Web API [3.27.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.27.0)


Documento tradotto in italiano:
