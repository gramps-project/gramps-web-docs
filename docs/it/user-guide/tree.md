---
title: Albero genealogico
description: 'Come visualizzare e navigare nei grafici interattivi dell’albero genealogico di Gramps Web: albero degli antenati, albero dei discendenti, grafico a clessidra, grafico delle relazioni, diagramma a ventaglio e durata della vita.'
---

La pagina Albero genealogico è accessibile dalla barra laterale e mostra grafici interattivi centrati su una persona selezionata. Sono disponibili sei tipi di grafico tramite le schede nella parte superiore della pagina.

## Selezionare la persona di partenza

Tutti i grafici iniziano dalla persona attualmente selezionata nell’albero (mostrata nella barra degli strumenti). La persona attualmente al centro è evidenziata da un’ombra. Usa il pulsante **Persona principale** per tornare alla tua persona principale oppure il pulsante **Indietro** per tornare alla persona visualizzata in precedenza. Facendo clic sulla scheda di una persona in qualsiasi grafico, il grafico viene ricentrato su quella persona.

Se non è stata impostata alcuna persona principale, la pagina offre un pulsante **Imposta persona principale** per cercarne e selezionarne direttamente una. Se l’albero non contiene ancora persone, gli utenti con il ruolo Editor o superiore visualizzano invece un pulsante **Nuova persona**: la prima persona creata in un albero vuoto diventa automaticamente la tua persona principale, quindi il grafico viene visualizzato immediatamente.

## Tipi di grafico

### Albero degli antenati

Un albero genealogico che mostra gli antenati della persona selezionata. I genitori compaiono a sinistra (o a destra, a seconda della disposizione), i nonni più all’esterno e così via.

### Albero dei discendenti

Mostra i discendenti della persona selezionata: figli, nipoti e così via.

### Grafico a clessidra

Combina gli antenati sopra e i discendenti sotto la persona selezionata in un’unica vista.

### Grafico delle relazioni

Mostra la persona selezionata con i suoi parenti in tutte le direzioni, fino al **Grado massimo di separazione** impostato nelle [preferenze](#chart-preferences).

Per vedere il rapporto di parentela tra due persone, scegli la seconda persona con il pulsante **Collegamento a un’altra persona** nella barra degli strumenti. Il grafico mostra quindi solo le persone presenti nelle catene più brevi di legami familiari tra le due, inclusi i legami attraverso il matrimonio. **Solo parenti di sangue** limita i risultati ai legami di nascita, escludendo quindi anche i rapporti adottivi, acquisiti e di affidamento. Nella pagina di una persona, il rapporto con la tua persona principale è un collegamento a questo grafico. Entrambe le funzioni richiedono Gramps Web API 3.27 o versioni successive.

Ogni coppia è collegata da un piccolo nodo familiare tra i due partner. Passaci sopra con il puntatore, oppure fai clic o toccalo, per visualizzare i dettagli della famiglia, come la data e il luogo del matrimonio e i figli, senza lasciare il grafico. Il pulsante **Apri** nell’anteprima conduce alla pagina della famiglia. Il nodo di una coppia non sposata ha un contorno tratteggiato.

:::note
La stessa persona può comparire più di una volta nel grafico, ad esempio quando qualcuno è stato sposato più volte e compare in diverse unità familiari. Questo è intenzionale, non un errore.
:::

### Diagramma a ventaglio

Un albero genealogico circolare. Gli antenati si diramano verso l’esterno a partire dalla persona selezionata al centro.

Per visualizzare anche il partner e i figli della persona, imposta **Tipo di diagramma a ventaglio** nelle [preferenze](#chart-preferences) su **Diagramma a ventaglio a 2 direzioni**. Se la persona ha diverse famiglie o più figli di quanti ne possano essere visualizzati, una scheda accanto al partner o ai figli apre un menu da cui effettuare una scelta.

Il pulsante **Colore** nella barra degli strumenti colora i segmenti in base a una proprietà di ogni persona: il numero di eventi o note, l’anno di nascita, l’anno di morte, l’età, il cognome, la religione o la frequenza degli antenati (la frequenza con cui una persona compare nel grafico). La colorazione per cognome usa il cognome del nome di nascita della persona oppure, se non esiste un nome di nascita, quello del nome principale. Per rimuovere la colorazione, cancella il chip che mostra il colore scelto.

### Durata della vita

Mostra le vite della persona selezionata, dei suoi antenati e dei suoi figli come barre su un asse temporale comune, così puoi vedere chi era in vita nello stesso periodo.

- Una barra diventa sfumata nei punti in cui una data è incerta o mancante e `~` indica un’età calcolata a partire da una data di questo tipo.
- Una persona nata più di 100 anni fa viene considerata morta anche se non è registrata alcuna morte.
- La rotellina del mouse scorre l’elenco delle persone. Per ingrandire o ridurre l’asse temporale, tieni premuto Ctrl (o Cmd) mentre scorri oppure usa i pulsanti dello zoom.

## Spostarsi tra i parenti ed espandere i rami

Nell’Albero degli antenati e nel Diagramma a ventaglio, la persona selezionata dispone di un pulsante a forma di chevron che apre un menu dei suoi figli. Nell’Albero dei discendenti, apre invece un menu dei suoi genitori. Scegliendo una persona dal menu, il grafico viene centrato su di essa.

Nell’Albero degli antenati, nell’Albero dei discendenti e nel Grafico a clessidra, le persone ai margini del grafico i cui genitori o figli non sono visualizzati hanno un chevron sul lato in cui continua il loro ramo. Facendovi clic aggiungi una generazione al ramo, mentre la persona selezionata rimane la stessa. In questo modo, puoi ad esempio visualizzare tutti i nonni e poi seguire una sola linea ancora più indietro. I rami espansi vengono reimpostati quando selezioni un’altra persona o passi a un grafico diverso.

## Controlli di navigazione

Tutti i tipi di grafico condividono una barra degli strumenti con i seguenti pulsanti:

- **Persona principale** – torna alla tua persona principale
- **Indietro** – torna alla persona centrata in precedenza
- **Dettagli persona** – apre la pagina del profilo completo della persona attualmente al centro
- **Preferenze** – apre una finestra di dialogo per modificare le opzioni di visualizzazione specifiche del grafico (vedi sotto)

Tutti i grafici supportano la **panoramica** (fai clic e trascina) e, ad eccezione di [Durata della vita](#lifespans), lo **zoom** con la rotellina del mouse o usando il gesto di avvicinamento delle dita.

## Preferenze dei grafici

La finestra di dialogo **Preferenze** (icona a forma di ingranaggio nella barra degli strumenti) consente di modificare le seguenti opzioni, a seconda del tipo di grafico:

- **Numero massimo di generazioni di antenati** – quante generazioni di antenati visualizzare
- **Numero massimo di generazioni di discendenti** – quante generazioni di discendenti visualizzare
- **Grado massimo di separazione** – per il Grafico delle relazioni, quanti legami familiari di distanza dalla persona selezionata devono essere visualizzati. Valori elevati possono rallentare il caricamento del grafico negli alberi di grandi dimensioni.
- **Numero massimo di immagini visualizzate** – limita le foto dei profili mostrate nel grafico per migliorare le prestazioni
- **Formato di visualizzazione dei nomi** – controlla come vengono visualizzati i nomi nelle schede delle persone

Fai clic su **Reimposta** per ripristinare i valori predefiniti oppure su **Chiudi** per applicare le modifiche.

Le impostazioni delle preferenze dei grafici vengono memorizzate nell’archiviazione locale del browser, quindi persistono tra le sessioni sullo stesso dispositivo.

## Tipo di grafico predefinito

Il tipo di grafico mostrato quando apri per la prima volta la pagina Albero genealogico può essere configurato nelle [Impostazioni utente](../settings/). Viene memorizzato nel browser, quindi dovrai sceglierlo nuovamente sugli altri dispositivi.

## Modificare l’albero

Gli utenti con il ruolo Editor o superiore possono aggiungere e collegare persone direttamente nell’Albero degli antenati, nell’Albero dei discendenti, nel Grafico a clessidra e nel Grafico delle relazioni. Per i dettagli, consulta [Modificare l’albero genealogico](../tree-edit/).
