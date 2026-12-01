---
title: 'Novembre 2026: un nuovo aspetto, un assistente IA che modifica il tuo albero e molto altro'
date: 2026-11-18
author: David Straub
description: Un aspetto rinnovato, un assistente IA che può modificare il tuo albero, modifiche più semplici e un server che richiede un terzo della memoria.
---

Novembre ha portato uno dei più grandi aggiornamenti nella storia di Gramps Web.
L'app ha un **aspetto rinnovato** con un nuovo menu e un campo di ricerca, l'**assistente IA può proporre modifiche** al tuo albero e molte attività quotidiane – modificare eventi, aggiungere tag, filtrare, riordinare – sono diventate più semplici.
Dietro le quinte, l'immagine Docker del server è **meno della metà rispetto alle dimensioni precedenti** e un server inattivo richiede circa un terzo della memoria.

Questo articolo tratta quattro versioni con nuove funzionalità di Gramps Web, dalla 26.11.0 alla 26.11.3, e le versioni 3.25 e 3.26 dell'API di Gramps Web.

## Un aspetto rinnovato

![Pagina di una persona con il menu principale espanso che mostra il nome dell'albero e la ricerca nella barra dell'app con i risultati per "Windsor" durante la digitazione](/blog/gramps-web-november-2026/app-bar.png)

Il menu principale e la barra dell'app in alto sono stati ricostruiti e, nel frattempo, è stato rinnovato lo stile dell'intera app.

- Il **menu** può essere ridotto a una barra di icone e mostra il nome dell'albero in alto.
- La **barra dell'app** mostra il titolo della pagina corrente.
- Il **campo di ricerca** nella barra dell'app mostra i risultati mentre digiti e può essere limitato a determinati tipi di oggetto. Premi `s` per raggiungerlo.
- La **campanella** apre un menu con le attività in corso e le notifiche più recenti, inclusa una notifica quando **altri utenti modificano l'albero**.
- La dashboard ha un'intestazione con il nome dell'albero e un'immagine di benvenuto.

Se hai commenti sul nuovo aspetto, condividili in [questa discussione sul forum](https://gramps.discourse.group/t/gramps-web-navigation-style-refresh/10177).

## L'assistente IA può modificare il tuo albero

![Scheda delle modifiche proposte dall'assistente, con nuovi record ed evidenziazione dei campi e un pulsante Applica](/blog/gramps-web-november-2026/ai-proposal.png)

Fino a oggi, l'[assistente IA](../../../../../user-guide/chat/) poteva solo rispondere alle domande.
Ora può anche proporre modifiche.
Se trovi una persona in una fonte, incolla nel chat una **schermata** e chiedi all'assistente di aggiungere la persona e una citazione.
L'assistente legge l'immagine, verifica cosa è già presente nel tuo albero e mostra le modifiche proposte in una scheda sotto la risposta, elencando ogni record che aggiungerebbe, modificherebbe o eliminerebbe.
Nulla viene salvato finché non fai clic su **Applica** e le modifiche possono essere annullate come qualsiasi altra modifica.

L'assistente è inoltre diventato più efficace nel rispondere a domande che richiedono filtri, come «quali coppie avevano cinque o più figli?».

Sia le proposte sia le immagini devono essere abilitate dall'amministratore del server; consulta [Note per gli amministratori](#notes-for-administrators) di seguito.

## Ricerca più veloce, leggera e migliore

La parte server di Gramps Web è stata notevolmente alleggerita:

- L'immagine Docker occupa circa **750 MB** da scaricare invece di 1,95 GB.
- Un server inattivo con le impostazioni predefinite usa circa **0,6 GB di memoria** invece di 1,8 GB.
- Gli **elenchi** di persone ed eventi sono da 4 a 7 volte più veloci negli alberi di grandi dimensioni e il filtraggio richiede secondi anziché minuti.
- La **ricerca** è stata ricostruita da zero. È più veloce e precisa: «birth» non corrisponde più a ogni persona; inoltre trova i tipi standard in base al loro nome nella tua lingua, quindi «Taufe» trova i battesimi in tedesco.

Questo è stato possibile rimuovendo la ricerca semantica, una funzionalità alla base della prima versione dell'assistente IA, ma che richiedeva molte risorse del server.
L'assistente non ne ha più bisogno.

## Modifiche più semplici

- **Trascinamento** per riordinare le righe e gli elementi multimediali della galleria in modalità di modifica, con una pressione prolungata sugli schermi tattili.
- Un **editor delle date** rielaborato spiega ogni tipo di data e rileva i giorni e i mesi non validi.
- Fai clic sul **titolo** di un'attività, di una fonte, di un archivio o di un oggetto multimediale per modificarlo direttamente nell'intestazione.
- La modifica di un **evento** dalla pagina di una persona o di una famiglia ora modifica l'evento stesso, con il relativo tipo, la data, la descrizione e il luogo. Ti viene chiesto di confermare se altre persone condividono l'evento.
- Nella pagina di un evento, è possibile aggiungere e rimuovere i **partecipanti** e assegnare loro un ruolo diverso; il loro collegamento all'evento può avere citazioni, note e attributi propri.

## Lavorare con molti oggetti

- Gli oggetti selezionati nelle viste elenco possono essere **contrassegnati** e **resi privati o pubblici** in un'unica operazione, mentre **seleziona tutto** seleziona ogni elemento corrispondente ai filtri correnti.
- I [tag](../../../../../user-guide/tags/) vengono mostrati in tutte le tabelle e nei risultati di ricerca.
- Gli elenchi hanno **più filtri**, ad esempio per cercare le persone per nome o le fonti per autore; inoltre, i filtri avanzati possono essere salvati sul tuo dispositivo.
- L'[elenco delle attività](../../../../../user-guide/tasks/) può essere filtrato e ordinato e ogni riga ha un menu dello stato.
- I collegamenti possono essere aperti in una nuova scheda.

## Privacy

Gli eventi, i nomi, gli attributi, gli indirizzi e altre parti di un record ora mostrano un **lucchetto** quando sono [privati](../../../../../user-guide/privacy/) e le relative finestre di modifica hanno un interruttore della privacy.
Un lucchetto pieno indica che l'oggetto stesso è privato; un lucchetto vuoto indica che è privato solo il collegamento all'oggetto.
Anche le corrispondenze del DNA e i dati del DNA-Y possono essere resi privati.

## DNA

- Le [corrispondenze del DNA](../../../../../user-guide/dna-matches/) mostrano una **relazione stimata** basata sui segmenti condivisi, con un avviso quando non corrisponde alla relazione registrata nell'albero.
- Il [browser dei cromosomi](../../../../../user-guide/chromosome-browser/) può colorare le corrispondenze in base agli antenati comuni, non nasconde più i segmenti sovrapposti e può essere scaricato in formato SVG.
- La discendenza del [DNA-Y](../../../../../user-guide/y-dna/) include la linea paterna documentata nel tuo albero e ogni clade contiene un collegamento all'albero YFull.

## Importazione ed esportazione

L'[importazione](../../../../../administration/import/) ha una pagina dedicata e un albero vuoto mostra un blocco **Inizia** che conduce a essa.
Le importazioni mostrano l'avanzamento, ti avvisano quando l'albero contiene già delle persone e indicano cosa non è stato possibile importare; il rapporto può essere copiato o scaricato per condividerlo nel forum.
Le importazioni GEDCOM 7 sono più complete e ora includono testimoni, relazioni adottive e affidatarie, residenze e occupazioni.
I file multimediali provenienti da altri programmi vengono associati in base al nome del file, quindi un percorso come `C:\Users\…\grandpa.jpg` trova `grandpa.jpg` nell'archivio ZIP.

Le [esportazioni](../../../../../administration/export/) offrono un pulsante **Scarica** quando il file è pronto.

## Aiuto nell'app

Le schermate che richiedono informazioni che l'interfaccia non può fornire ora hanno un **pulsante di aiuto** accanto all'intestazione, che apre la pagina corrispondente di questa documentazione nella tua lingua.
La documentazione contiene nuove pagine per l'[indice di ricerca](../../../../../administration/search-index/), [Controlla e ripara](../../../../../administration/check-repair/) e i [backup](../../../../../administration/backups/).

## Altri miglioramenti

- La vista multimediale apre i contenuti nella **lightbox**, i video ricevono miniature e audio e video vengono riprodotti nella lightbox, negli articoli del blog e nelle note.
- La **mappa storica** segue il cursore dell'anno in tempo reale, la sua opacità può essere modificata e può essere allineata con maggiore precisione.
- La **cronologia** e la **mappa** includono eventi familiari come i matrimoni.
- Il **grafico delle relazioni** apre un'anteprima della famiglia e il suo grado di separazione non è più limitato a 6.
- Gli eventi mostrano il **nome storico** del luogo alla data dell'evento.
- Il **grafico a ventaglio** usa il cognome del nome di nascita per i colori e non esaurisce più la memoria con molte generazioni.
- La modifica della password **mantiene attiva la sessione** e ti disconnette da tutte le altre sessioni.
- Quando accedi di nuovo, vengono offerti i metodi di accesso collegati al tuo account.

## Note per gli amministratori

**Con la configurazione Docker standard non è necessario eseguire alcuna operazione.**
L'indice di ricerca di ogni albero viene ricostruito in background la prima volta che viene aperto; pertanto, dopo l'aggiornamento, i risultati di ricerca potrebbero essere incompleti per un breve periodo.

Devi intervenire solo nei seguenti casi:

- **PostgreSQL precedente alla versione 12:** aggiornalo, poiché il nuovo indice di ricerca richiede PostgreSQL 12 o versioni successive.
- **Modelli Cohere, Hugging Face o xAI per l'assistente IA:** passa a un altro provider. I modelli Hugging Face restano utilizzabili tramite il relativo endpoint compatibile con OpenAI.
- **Entry point personalizzato:** esegui `python3 -m gramps_webapi --config <config> user migrate`.
- **Installazione con pip:** è richiesta la versione `gramps-gedcom7` 0.6.0 o successiva.

Nuove opzioni per l'[assistente IA](../../../../../install_setup/chat/):

- `LLM_ALLOW_WRITE_PROPOSALS` consente all'assistente di proporre modifiche agli utenti con diritti di modifica. Per tali utenti aggiunge circa 3.300 token per richiesta.
- `LLM_VISION` deve essere impostata se il tuo modello accetta immagini. Ogni immagine conta come un'unità di utilizzo dell'IA.

Le opzioni `VECTOR_EMBEDDING_MODEL`, `VECTOR_EMBEDDING_BASE_URL` e `VECTOR_EMBEDDING_API_KEY` vengono ignorate e possono essere rimosse.
Su SQLite, prima dell'aggiornamento puoi eliminare `search_index.db` per liberare spazio su disco, poiché viene comunque ricostruito.

La mappa ora richiede un browser con supporto per WebGL2.

Le immagini di rilascio di Gramps Web 26.11.3 contengono Gramps Web API 3.26, richiesta da diverse nuove funzionalità. Se esegui separatamente l'app e l'API, aggiorna entrambi.

## Grazie

Queste versioni contengono ben più di 100 pull request.
Un grande grazie a tutte le persone che hanno contribuito al codice, soprattutto a chi lo ha fatto per la prima volta:
[@dsblank](https://github.com/dsblank),
[@elig-45](https://github.com/elig-45),
[@giang17](https://github.com/giang17),
[@GrameJunior](https://github.com/GrameJunior) (primo contributo),
[@igordutra](https://github.com/igordutra) (primo contributo),
[@jayhemnani9910](https://github.com/jayhemnani9910) (primo contributo),
[@jerive](https://github.com/jerive),
[@jon99nelson-svg](https://github.com/jon99nelson-svg) (primo contributo),
[@lukasganster](https://github.com/lukasganster),
[@Nazivon](https://github.com/Nazivon) (primo contributo),
[@pcc0x](https://github.com/pcc0x) (primo contributo),
[@petermgrund](https://github.com/petermgrund),
[@scotCW](https://github.com/scotCW) e
[@thobgg](https://github.com/thobgg) (primo contributo),
e a tutti i traduttori su [Weblate](https://hosted.weblate.org/projects/gramps-project/) che mantengono Gramps Web disponibile in così tante lingue.

## Tutte le modifiche

L'elenco completo delle modifiche, con i collegamenti a ogni pull request, è disponibile nelle note di rilascio su GitHub:

- Gramps Web [26.11.0](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.0), [26.11.1](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.1), [26.11.2](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.2), [26.11.3](https://github.com/gramps-project/gramps-web/releases/tag/v26.11.3)
- Gramps Web API [3.25.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.25.0), [3.26.0](https://github.com/gramps-project/gramps-web-api/releases/tag/v3.26.0)
