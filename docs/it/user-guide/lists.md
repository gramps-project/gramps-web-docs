---
title: Elenchi
description: Come ordinare, filtrare, eliminare, etichettare e unire gli oggetti nelle viste elenco di Gramps Web, inclusi i filtri avanzati e salvati.
---

Ogni tipo di oggetto in Gramps Web ha una vista elenco: Persone, Famiglie, Eventi, Luoghi, Fonti, Citazioni, Archivi, Note e File multimediali. Funzionano tutti allo stesso modo e condividono gli stessi strumenti per ordinare, filtrare e modificare più elementi contemporaneamente.

## Ordinamento e paginazione

Fai clic sull'intestazione di una colonna per ordinare in base a quella colonna; fai di nuovo clic per invertire l'ordine. L'ordinamento viene eseguito dal server, quindi si applica all'intero elenco, non solo alla pagina che stai visualizzando.

Gli elenchi lunghi sono suddivisi in pagine. Usa i controlli di paginazione in fondo per spostarti tra le pagine.

Sugli schermi stretti, la tabella passa automaticamente a un layout compatto, così le viste elenco rimangono utilizzabili su un telefono.

## Scelta delle colonne

Fai clic sull'icona a forma di ingranaggio all'estremità destra della barra degli strumenti sopra l'elenco per aprire la finestra di dialogo **Colonne**. Seleziona o deseleziona una colonna per mostrarla o nasconderla. **Ripristina** ripristina la selezione predefinita per quell'elenco.

Deve rimanere visibile almeno una colonna, quindi non è possibile deselezionare l'ultima colonna rimasta.

Oltre alle colonne predefinite, ogni elenco offre una colonna **Etichette** e, per gli utenti che possono visualizzare i record privati, una colonna **Privacy** che mostra un lucchetto per ogni oggetto privato. Se hai modificato in precedenza la selezione delle colonne di un elenco, le nuove colonne come **Etichette** non vengono aggiunte automaticamente; selezionale nella finestra di dialogo.

La selezione delle colonne viene memorizzata per tipo di oggetto e per albero genealogico. Viene salvata nel browser, quindi non è visibile agli altri utenti, ma non ti segue quando usi un browser o un dispositivo diverso.

## Filtraggio

Fai clic sul pulsante **filtro** per aprire il pannello dei filtri. Offre tre modalità di filtraggio, che possono essere combinate:

- **Filtri pronti all'uso** in sezioni comprimibili che dipendono dal tipo di oggetto. Per le persone, ad esempio, puoi filtrare per nome, anno di nascita, anno di morte, varie proprietà della persona, numero di associazioni, etichette e in base al fatto che un oggetto sia privato o pubblico. Le famiglie possono essere filtrate per nome del padre, della madre o di un figlio, le fonti per autore e i luoghi e gli archivi per tipo.
- **Filtro avanzato** – un generatore di condizioni per i filtri che non possono essere espressi con quelli pronti all'uso, descritto [di seguito](#filtro-avanzato).
- **GOQL** – un campo di testo per un'espressione nel [linguaggio di interrogazione degli oggetti di Gramps](../goql/), con evidenziazione della sintassi. Digita l'espressione e premi Invio oppure fai clic su **Applica**. Se l'espressione non è valida, il campo viene contrassegnato come errore. Un'espressione viene applicata in aggiunta agli altri filtri.

I filtri attivi vengono mostrati come chip in una riga sotto la barra degli strumenti. Rimuovi un singolo filtro facendo clic sul pulsante per cancellare il chip oppure usa **Cancella tutti i filtri** per rimuoverli tutti in una volta.

### Filtro avanzato

Fai clic su **Filtro avanzato** in fondo al pannello dei filtri per aprire il generatore di condizioni. Le sue condizioni sono le regole di filtro note da Gramps Desktop, come "Persone con il &lt;nome&gt;" o "Antenati di &lt;persona&gt;".

- Fai clic su **Aggiungi condizione** per scegliere una regola. Le regole sono raggruppate in categorie e possono essere cercate per nome o descrizione.
- Inserisci i parametri della regola. Ogni parametro ha un campo di inserimento corrispondente, ad esempio un campo per la data, un selettore di etichette o un selettore di oggetti per una persona o un luogo.
- Scegli come combinare le condizioni di un gruppo: **Tutte le condizioni**, **Qualsiasi condizione** oppure, tramite il menu accanto, **Esattamente una condizione**.
- Fai clic su **Aggiungi gruppo** per aggiungere un gruppo di condizioni all'interno di un altro gruppo, con una propria modalità di combinazione.
- Seleziona **Non** su una condizione o un gruppo per invertirlo.

Fai clic su **Applica** per filtrare l'elenco.

I filtri pronti all'uso e l'espressione GOQL attivi quando apri il generatore vengono visualizzati al suo interno come condizioni. Un'espressione GOQL può anche essere aggiunta come condizione autonoma, ad esempio per combinare più espressioni con **Qualsiasi condizione**. Se il filtro che crei può essere espresso con i filtri pronti all'uso, dopo l'applicazione viene mostrato insieme a essi. Altrimenti viene mostrato come un singolo chip **Filtro avanzato** e il pannello dei filtri offre un pulsante **Modifica** per riaprire il generatore.

:::note
Le regole che fanno riferimento ai filtri personalizzati salvati in Gramps Desktop non sono disponibili nel generatore. Le regole vengono visualizzate nella tua lingua con Gramps Web API 3.24 o versioni successive.
:::

#### Filtri salvati

Per riutilizzare un filtro che hai creato, fai clic su **Salva** nel generatore di condizioni e assegnagli un nome. Il salvataggio con un nome già esistente sostituisce quel filtro. **Filtri salvati** nel generatore elenca i filtri salvati per il tipo di oggetto corrente; selezionandone uno lo carichi nel generatore, dove puoi modificarlo prima di fare clic su **Applica**.

I filtri salvati vengono memorizzati nel browser, per albero genealogico e tipo di oggetto, quindi non sono disponibili per altri utenti o sugli altri tuoi dispositivi.

Un filtro salvato può smettere di funzionare quando l'albero cambia, ad esempio se fa riferimento a una persona che nel frattempo è stata eliminata (il selettore di oggetti mostra quindi "Non trovato"). Non è possibile applicare o salvare un filtro di questo tipo finché la condizione non viene corretta.

## Selezione degli oggetti e operazioni su più oggetti

Gli utenti con autorizzazioni di modifica vedono un pulsante **Seleziona** accanto al pulsante del filtro. Fai clic su di esso per entrare nella modalità di selezione, che aggiunge una casella di controllo a ogni riga.

Seleziona gli oggetti desiderati e viene visualizzata una barra degli strumenti che mostra quanti oggetti sono selezionati, insieme a un menu a discesa **Azione** e a un pulsante **Applica**.

La casella di controllo nell'intestazione della tabella seleziona tutti gli oggetti nella pagina corrente. Se più oggetti corrispondono ai filtri correnti, la barra degli strumenti offre quindi **Seleziona tutto (N)**, che seleziona tutti gli N oggetti corrispondenti in tutte le pagine. Deselezionare una riga, cambiare pagina o modificare i filtri, oppure uscire dalla modalità di selezione termina questa selezione.

### Eliminazione

Seleziona uno o più oggetti, scegli **Elimina** e fai clic su **Applica**. Una finestra di dialogo di conferma ti chiede di confermare e avvisa che l'azione non può essere annullata.

L'eliminazione di più di dieci oggetti viene eseguita come attività in background. Il relativo avanzamento viene mostrato accanto al pulsante **Applica** e in [Notifiche](../notifications/), e l'elenco viene ricaricato al termine.

:::tip
Le eliminazioni vengono registrate nella [cronologia delle revisioni](../revisions/) come qualsiasi altra modifica, quindi un'eliminazione multipla accidentale può essere annullata annullando la transazione corrispondente.
:::

### Etichette e privacy

Le azioni **Aggiungi etichetta**, **Rimuovi etichetta** e **Privacy** modificano contemporaneamente tutti gli oggetti selezionati (richiede Gramps Web API 3.26 o versioni successive):

- **Aggiungi etichetta** aggiunge un'etichetta esistente o una nuova etichetta che crei nella finestra di dialogo.
- **Rimuovi etichetta** rimuove un'etichetta dagli oggetti selezionati che la contengono.
- **Privacy** contrassegna gli oggetti selezionati come privati o pubblici. Questo modifica solo gli oggetti stessi, non le loro parti o i record a cui rimandano: consulta [Record privati](../privacy/).

Come per l'eliminazione, la modifica di più di dieci oggetti viene eseguita come attività in background. Le modifiche vengono registrate nella [cronologia delle revisioni](../revisions/) come un'unica transazione, quindi possono essere annullate insieme.

### Unione

Seleziona **esattamente due** oggetti, scegli **Unisci** e fai clic su **Applica**. Una finestra di dialogo chiede quale dei due deve fornire i dati principali per l'oggetto unito; fai clic su quello che vuoi mantenere come principale. I dati dell'altro oggetto vengono uniti al primo e i riferimenti vengono aggiornati.

L'unione è disponibile per persone, famiglie, eventi, luoghi, fonti e citazioni. Non è disponibile per archivi, note e oggetti multimediali.

Nella vista dei file multimediali, la selezione funziona sia nella galleria sia nel layout elenco: nella modalità di selezione, facendo clic su un riquadro o una riga lo selezioni o deselezioni. Gli oggetti multimediali non possono essere uniti.

Se scegli un'azione senza una selezione valida, ad esempio un'unione con un solo oggetto selezionato, una finestra di dialogo spiega cosa è necessario fare.
