---
title: Albero genealogico
description: 'Come visualizzare e navigare nei grafici interattivi dell’albero genealogico di Gramps Web: albero degli antenati, albero dei discendenti, grafico a clessidra, grafico delle relazioni, grafico a ventaglio e durata della vita.'
---

La pagina Albero genealogico è accessibile dalla barra laterale e mostra grafici interattivi centrati su una persona selezionata. Sono disponibili sei tipi di grafico tramite le schede nella parte superiore della pagina.

## Selezionare la persona iniziale

Tutti i grafici partono dalla persona attualmente selezionata nell’albero (mostrata nella barra degli strumenti). La persona attualmente al centro è evidenziata da un’ombra esterna. Usa il pulsante **Persona principale** per tornare alla tua persona principale, oppure il pulsante **Indietro** per tornare alla persona visualizzata in precedenza. Facendo clic sulla scheda di una persona in qualsiasi grafico, il grafico viene ricentrato su quella persona.

Se non è stata impostata alcuna persona principale, la pagina offre un pulsante **Imposta persona principale** per cercarne e selezionarne direttamente una. Se l’albero non contiene ancora persone, gli utenti con il ruolo Editor o superiore vedono invece un pulsante **Nuova persona**: la prima persona creata in un albero vuoto diventa automaticamente la tua persona principale, quindi il grafico viene mostrato subito.

## Tipi di grafico

### Albero degli antenati

Un albero genealogico che mostra gli antenati della persona selezionata. I genitori appaiono a sinistra (o a destra, a seconda della disposizione), i nonni più all’esterno e così via.

### Albero dei discendenti

Mostra i discendenti della persona selezionata: figli, nipoti e così via.

### Grafico a clessidra

Combina in un’unica vista gli antenati sopra e i discendenti sotto la persona selezionata.

### Grafico delle relazioni

Mostra la persona selezionata con i suoi parenti in tutte le direzioni, fino al **Grado massimo di separazione** impostato nelle [preferenze](#chart-preferences).

Per vedere il legame tra due persone, scegli la seconda persona con il pulsante **Collegamento a un’altra persona** nella barra degli strumenti. Il grafico mostra quindi solo le persone presenti nelle catene più brevi di legami familiari tra le due persone, inclusi i legami attraverso il matrimonio. **Solo consanguinei** limita i risultati ai legami di nascita, escludendo quindi anche le relazioni adottive, acquisite e affidatarie. Nella pagina di una persona, la relazione con la tua persona principale è un collegamento a questo grafico. Per entrambe le funzioni è necessaria Gramps Web API 3.27 o versione successiva.

Ogni coppia è collegata da un piccolo nodo familiare tra i due partner. Passaci sopra con il mouse, oppure fai clic o toccalo, per visualizzare i dettagli della famiglia, come la data e il luogo del matrimonio e i figli, senza lasciare il grafico. Il pulsante **Apri** nell’anteprima conduce alla pagina della famiglia. Il nodo di una coppia non sposata ha un contorno tratteggiato.

:::note
La stessa persona può apparire più di una volta nel grafico, ad esempio quando qualcuno si è sposato più volte e appare in diverse unità familiari. Questo comportamento è intenzionale e non è un errore.
:::

### Grafico a ventaglio

Un albero genealogico circolare. Gli antenati si irradiano verso l’esterno dalla persona selezionata al centro.

Per visualizzare anche il partner e i figli della persona, imposta **Tipo di grafico a ventaglio** nelle [preferenze](#chart-preferences) su **Grafico a ventaglio a 2 direzioni**. Se la persona ha diverse famiglie o più figli di quanti ne possano essere visualizzati, una scheda accanto al partner o ai figli apre un menu da cui effettuare la scelta.

Il pulsante **Colore** nella barra degli strumenti colora i segmenti in base a una proprietà di ogni persona: il numero di eventi o note, l’anno di nascita, l’anno di morte, l’età, il cognome, la religione o la frequenza degli antenati (la frequenza con cui una persona appare nel grafico). La colorazione per cognome usa il cognome del nome di nascita della persona oppure, se non è presente, quello del nome principale. Per rimuovere la colorazione, cancella il chip che mostra il colore scelto.

### Durata della vita

Mostra le vite della persona selezionata, dei suoi antenati e dei suoi figli come barre su un asse temporale comune, così puoi vedere chi era in vita nello stesso periodo.

- Una barra diventa sfumata quando una data è incerta o mancante, mentre `~` indica un’età calcolata a partire da tale data.
- Chi è nato più di 100 anni fa viene considerato deceduto anche se non è registrata alcuna morte.
- La rotellina del mouse scorre l’elenco delle persone. Per ingrandire o ridurre l’asse temporale, tieni premuto Ctrl (o Cmd) mentre scorri, oppure usa i pulsanti dello zoom.

## Spostarsi tra i parenti ed espandere i rami

Nell’Albero degli antenati e nel Grafico a ventaglio, la persona selezionata ha un pulsante a forma di chevron che apre un menu con i suoi figli. Nell’Albero dei discendenti, apre invece un menu con i suoi genitori. Scegliendo una persona dal menu, il grafico viene centrato su di essa.

Nell’Albero degli antenati, nell’Albero dei discendenti e nel Grafico a clessidra, le persone ai margini del grafico i cui genitori o figli non sono mostrati hanno un chevron sul lato in cui prosegue il ramo. Facendo clic su di esso aggiungi una generazione a quel ramo, mentre la persona selezionata rimane la stessa. In questo modo, ad esempio, puoi visualizzare tutti i nonni e poi seguire un solo ramo più indietro. I rami espansi vengono ripristinati quando selezioni un’altra persona o passi a un grafico diverso.

## Controlli di navigazione

Tutti i tipi di grafico condividono una barra degli strumenti con i seguenti pulsanti:

- **Persona principale** – torna alla tua persona principale
- **Indietro** – torna alla persona precedentemente centrata
- **Dettagli persona** – apre la pagina completa del profilo della persona attualmente al centro
- **Preferenze** – apre una finestra di dialogo per modificare le opzioni di visualizzazione specifiche del grafico (vedi sotto)

Tutti i grafici supportano il **pan** (fai clic e trascina) e, ad eccezione di [Durata della vita](#lifespans), lo **zoom** con la rotellina del mouse o pizzicando.

## Preferenze del grafico

La finestra di dialogo **Preferenze** (icona a forma di ingranaggio nella barra degli strumenti) ti consente di modificare le seguenti opzioni, a seconda del tipo di grafico:

- **Numero massimo di generazioni di antenati** – quante generazioni di antenati visualizzare
- **Numero massimo di generazioni di discendenti** – quante generazioni di discendenti visualizzare
- **Grado massimo di separazione** – per il Grafico delle relazioni, quanti legami familiari dalla persona selezionata possono separare le persone visualizzate. Valori elevati possono rallentare il caricamento del grafico negli alberi di grandi dimensioni.
- **Numero massimo di immagini visualizzate** – limita le foto dei profili mostrate nel grafico per migliorare le prestazioni
- **Formato di visualizzazione del nome** – controlla come vengono mostrati i nomi nelle schede delle persone

Fai clic su **Reimposta** per ripristinare i valori predefiniti oppure su **Chiudi** per applicare le modifiche.

Le impostazioni delle preferenze del grafico vengono memorizzate nell’archiviazione locale del browser, quindi persistono tra le sessioni sullo stesso dispositivo.

## Tipo di grafico predefinito

Il tipo di grafico mostrato quando apri per la prima volta la pagina Albero genealogico può essere configurato nelle [Impostazioni utente](../settings/). Il tipo predefinito scelto viene applicato su tutti i tuoi dispositivi.

## Modificare l’albero

Gli utenti con il ruolo Editor o superiore possono aggiungere e collegare persone direttamente dall’Albero degli antenati. Per maggiori dettagli, consulta [Modificare l’albero genealogico](../tree-edit/).
