---
title: Albero genealogico
description: 'Come visualizzare e navigare nei grafici interattivi dell’albero genealogico di Gramps Web: albero degli antenati, albero dei discendenti, grafico a clessidra, grafico delle relazioni e grafico a ventaglio.'
---

La pagina Albero genealogico è accessibile dalla barra laterale e visualizza grafici interattivi centrati su una persona selezionata. Sono disponibili cinque tipi di grafico tramite le schede nella parte superiore della pagina.

## Selezionare la persona di partenza

Tutti i grafici partono dalla persona attualmente selezionata nell’albero (visualizzata nella barra degli strumenti). La persona attualmente al centro è evidenziata da un’ombra. Usa il pulsante **Persona principale** per tornare alla tua persona principale oppure il pulsante **Indietro** per tornare alla persona visualizzata in precedenza. Facendo clic sulla scheda di una persona in qualsiasi grafico, il grafico viene ricentrato su quella persona.

Se non è stata impostata alcuna persona principale, la pagina offre un pulsante **Imposta persona principale** per cercarne e selezionarne direttamente una. Se l’albero non contiene ancora persone, gli utenti con il ruolo Editor o superiore vedono invece un pulsante **Nuova persona**: la prima persona creata in un albero vuoto diventa automaticamente la tua persona principale, quindi il grafico viene visualizzato immediatamente.

## Tipi di grafico

### Albero degli antenati

Un grafico genealogico che mostra gli antenati della persona selezionata. I genitori appaiono a sinistra (o a destra, a seconda della disposizione), i nonni più all’esterno e così via.

### Albero dei discendenti

Mostra i discendenti della persona selezionata: figli, nipoti e così via.

### Grafico a clessidra

Combina gli antenati sopra la persona selezionata e i discendenti sotto di essa in un’unica vista.

### Grafico delle relazioni

Mostra il percorso di relazione tra due persone. La persona selezionata è uno degli estremi; fai clic su un’altra persona nel grafico per impostarla come secondo estremo e visualizzare il percorso di relazione più breve tra loro.

Ogni coppia è collegata da un piccolo nodo familiare tra i due partner. Passaci sopra con il puntatore, oppure fai clic o toccalo, per visualizzare i dettagli della famiglia, come la data e il luogo del matrimonio e i figli, senza uscire dal grafico. Il pulsante **Apri** nell’anteprima conduce alla pagina della famiglia. Il nodo di una coppia non sposata ha un contorno tratteggiato.

:::note
La stessa persona può apparire più di una volta nel grafico, ad esempio quando qualcuno è stato sposato più volte e appare in diverse unità familiari lungo il percorso. Questo è intenzionale, non è un errore.
:::

### Grafico a ventaglio

Un grafico genealogico circolare. Gli antenati si irradiano verso l’esterno dalla persona selezionata al centro.

Il pulsante **Colore** nella barra degli strumenti colora i segmenti in base a una proprietà di ogni persona: il numero di eventi o note, l’anno di nascita, l’anno di morte, l’età, il cognome, la religione o la frequenza dell’antenato (la frequenza con cui una persona appare nel grafico). La colorazione per cognome usa il cognome del nome di nascita della persona oppure, se non esiste un nome di nascita, quello del nome principale. Per rimuovere la colorazione, cancella il chip che mostra il colore scelto.

## Spostarsi tra i parenti ed espandere i rami

Nell’Albero degli antenati e nel Grafico a ventaglio, la persona selezionata ha un pulsante a forma di chevron che apre un menu con i suoi figli. Nell’Albero dei discendenti, apre invece un menu con i suoi genitori. Scegliendo una persona dal menu, il grafico viene centrato su di essa.

Nell’Albero degli antenati, nell’Albero dei discendenti e nel Grafico a clessidra, le persone ai margini del grafico i cui genitori o figli non sono visualizzati hanno un chevron sul lato in cui prosegue il loro ramo. Facendo clic su di esso aggiungi una generazione a quel ramo, mentre la persona selezionata rimane la stessa. In questo modo, puoi ad esempio visualizzare tutti i nonni e poi seguire un solo ramo ancora più indietro. I rami espansi vengono reimpostati quando selezioni un’altra persona o passi a un grafico diverso.

## Controlli di navigazione

Tutti i tipi di grafico condividono una barra degli strumenti con i seguenti pulsanti:

- **Persona principale** – torna alla tua persona principale
- **Indietro** – torna alla persona precedentemente centrata
- **Dettagli persona** – apre la pagina del profilo completo della persona attualmente al centro
- **Preferenze** – apre una finestra di dialogo per modificare le opzioni di visualizzazione specifiche del grafico (vedi sotto)

Tutti i grafici supportano la **traslazione** (fai clic e trascina) e lo **zoom** (rotella di scorrimento o pizzicamento).

## Preferenze del grafico

La finestra di dialogo **Preferenze** (icona a forma di ingranaggio nella barra degli strumenti) consente di modificare le seguenti opzioni, a seconda del tipo di grafico:

- **Numero massimo di generazioni di antenati** – quante generazioni di antenati visualizzare
- **Numero massimo di generazioni di discendenti** – quante generazioni di discendenti visualizzare
- **Grado massimo di separazione** – per il Grafico delle relazioni, la lunghezza massima del percorso da cercare. Valori elevati possono rallentare il caricamento del grafico negli alberi di grandi dimensioni.
- **Numero massimo di immagini visualizzate** – limita le foto del profilo mostrate nel grafico per migliorare le prestazioni
- **Formato di visualizzazione dei nomi** – controlla la modalità di visualizzazione dei nomi nelle schede delle persone

Fai clic su **Reimposta** per ripristinare i valori predefiniti oppure su **Chiudi** per applicare le modifiche.

Le impostazioni delle preferenze del grafico vengono memorizzate nell’archiviazione locale del browser, quindi persistono tra le sessioni sullo stesso dispositivo.

## Tipo di grafico predefinito

Il tipo di grafico visualizzato quando apri per la prima volta la pagina Albero genealogico può essere configurato nelle [Impostazioni utente](../settings/). Il tipo predefinito scelto si applica a tutti i tuoi dispositivi.

## Modificare l’albero

Gli utenti con il ruolo Editor o superiore possono aggiungere e collegare persone direttamente dall’Albero degli antenati. Consulta [Modificare l’albero genealogico](../tree-edit/) per maggiori dettagli.
