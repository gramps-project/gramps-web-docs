---
title: Usa la gestione delle attività integrata
description: Come pianificare, stabilire le priorità e documentare la tua ricerca genealogica con la gestione delle attività integrata di Gramps Web.
---

Gramps Web contiene uno strumento integrato per la gestione delle attività genealogiche. È pensato per consentirti di pianificare e stabilire le priorità, ma anche di documentare le tue attività. Per questo motivo, le attività sono rappresentate come fonti nel database di Gramps. Dopo aver completato un'attività, il contenuto associato può fungere da fonte per documentare il processo di ricerca.

## Nozioni di base sulle attività

Le attività hanno le seguenti proprietà:

- Stato. Può essere "Open", "In Progress", "Blocked" o "Done"
- Priorità. Può essere "Low", "Medium" o "High"
- Etichette. Le etichette sono normali etichette di Gramps della fonte sottostante. (Nota che tutte le attività hanno inoltre l'etichetta `ToDo` per identificarle come attività, ma questa etichetta è nascosta nell'elenco delle attività per evitare confusione.)
- Titolo. Visualizzato nell'elenco delle attività
- Descrizione. Un campo di testo formattato che può essere usato per descrivere il problema, ma anche per documentare eventuali progressi
- File multimediali. Qualsiasi file multimediale allegato all'attività

## Crea un'attività

Poiché le attività sono normali oggetti di Gramps, possono essere modificate o create dallo stesso gruppo di utenti che può modificare o creare altri oggetti (come persone o eventi).

Per creare un'attività, fai clic sul pulsante + nella pagina dell'elenco delle attività. Inserisci almeno un titolo e, facoltativamente, una priorità, una descrizione, allegati ed etichette. Alla creazione, lo stato sarà sempre "Open".

## L'elenco delle attività

Per impostazione predefinita, l'elenco delle attività è ordinato per stato – le attività completate per ultime – e, all'interno di ogni stato, per priorità, dalla più alta alla più bassa. Il menu di ordinamento nella barra dei filtri consente inoltre di ordinare per priorità, titolo o ultima modifica (dalla più recente).

Fai clic su un'attività per aprirla. Gli utenti con autorizzazioni di modifica possono anche fare clic sull'icona dello stato di un'attività per modificarne direttamente lo stato nell'elenco, ad esempio per contrassegnarla come completata.

Il pulsante **filtro** sopra l'elenco filtra le attività per titolo, stato, priorità o etichetta, con un'espressione [GOQL](../goql/) o con il [filtro avanzato](../lists/#advanced-filter). Selezionando più stati o priorità vengono mostrate le attività che ne hanno almeno uno, ad esempio tutte le attività aperte e bloccate.

### Visualizzazione a scheda

I pulsanti alla fine della barra dei filtri consentono di passare dall'elenco a una scheda con una colonna per ogni stato. Gli utenti con autorizzazioni di modifica possono trascinare un'attività in un'altra colonna per modificarne lo stato. All'interno di una colonna, le attività sono sempre ordinate per priorità e poi per ultima modifica. Per modificare più attività contemporaneamente, usa l'elenco.

### Attività completate nascoste

Le attività completate vengono nascoste 14 giorni dopo la loro ultima modifica, sia nell'elenco sia nella scheda. Il pulsante **Show … older done tasks** le visualizza nuovamente temporaneamente. Il pulsante **Hide done tasks** nella barra dei filtri imposta un numero diverso di giorni o le mostra tutte permanentemente.

Questa impostazione e la scelta tra elenco e scheda vengono memorizzate nel tuo browser, separatamente per ogni albero, e non influiscono sugli altri utenti.

## Modifica un'attività

La pagina dell'attività non dispone di una "modalità di modifica" separata come gli altri oggetti di Gramps:

- Fai clic sul titolo per modificarlo. Premi Invio, fai clic su ✓ o fai clic altrove per salvare; premi Esc o fai clic su ✕ per annullare.
- Le modifiche allo stato e alla priorità vengono applicate immediatamente.
- Per modificare la descrizione o gli allegati, fai clic sul pulsante di modifica accanto all'intestazione della sezione. La descrizione viene salvata con il pulsante "save" sotto di essa; la modifica degli allegati termina con **Done**.
- Il pulsante del lucchetto imposta se l'attività è privata. La descrizione dell'attività avrà la stessa privacy.

Gli utenti senza autorizzazioni di modifica vedono lo stato e la priorità come testo, mentre le sezioni senza contenuto sono nascoste.

Sotto il titolo, gli editor vedono altri due pulsanti: **Edit Source** apre la fonte che rappresenta l'attività, dove è possibile modificare le altre note, citazioni e attributi. **Delete** elimina l'attività dopo una conferma e torna all'elenco delle attività; il messaggio che appare contiene un pulsante per annullare l'operazione e ripristinare l'attività.

## Modifica in blocco delle proprietà delle attività

Gli utenti con autorizzazioni di modifica vedono una casella di controllo in ogni riga dell'elenco delle attività. Seleziona le attività e usa **Set Priority** o **Set Status** sopra l'elenco per modificare tutte le attività selezionate contemporaneamente.

## Attività in Gramps Desktop

Quando aggiungi attività tramite Gramps Web, sia le fonti sia le note avranno l'etichetta `ToDo` associata, quindi le attività verranno visualizzate nel [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) desktop e nel [To Do Report](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Per aggiungere o modificare un'attività in Gramps Desktop, segui queste indicazioni

- Aggiungi una fonte con l'etichetta `ToDo` e il titolo dell'attività come titolo
- Facoltativamente, aggiungi alla fonte una nota con l'etichetta `ToDo`, il tipo "To Do" e la descrizione come testo
- Aggiungi un attributo "Status" e impostalo su "Open", "In Progress", "Blocked" o "Done"
- Aggiungi un attributo "Priority" e impostalo su 9 per bassa, 5 per media o 1 per alta (questi valori controintuitivi sono tratti dalla specifica iCalendar)
