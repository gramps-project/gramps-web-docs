---
title: Usa la gestione integrata delle attività
description: Come pianificare, assegnare priorità e documentare la tua ricerca genealogica con la gestione integrata delle attività di Gramps Web.
---

Gramps Web contiene uno strumento integrato per la gestione delle attività genealogiche. È pensato per aiutarti a pianificare e assegnare priorità, ma anche a documentare le tue attività. Per questo motivo, le attività sono rappresentate come fonti nel database di Gramps. Dopo aver completato un'attività, il contenuto associato può servire come fonte per documentare il processo di ricerca.

## Nozioni di base sulle attività

Le attività hanno le seguenti proprietà:

- Stato. Può essere "Aperta", "In corso", "Bloccata" o "Completata"
- Priorità. Può essere "Bassa", "Media" o "Alta"
- Etichette. Le etichette sono normali etichette Gramps della fonte sottostante. (Nota che tutte le attività hanno inoltre l'etichetta `ToDo` per identificarle come attività, ma questa etichetta è nascosta nell'elenco delle attività per evitare confusione.)
- Titolo. Visualizzato nell'elenco delle attività
- Descrizione. Un campo rich text che può essere utilizzato per descrivere il problema, ma anche per documentare i progressi compiuti
- File multimediali. Qualsiasi file multimediale allegato all'attività

## Crea un'attività

Poiché le attività sono normali oggetti Gramps, possono essere modificate o create dallo stesso gruppo di utenti che può modificare o creare altri oggetti (come persone o eventi).

Per creare un'attività, fai clic sul pulsante + nella pagina dell'elenco delle attività. Inserisci almeno un titolo e, facoltativamente, una priorità, una descrizione, allegati ed etichette. Al momento della creazione, lo stato sarà sempre "Aperta".

## L'elenco delle attività

Per impostazione predefinita, l'elenco delle attività è ordinato per stato – le attività completate sono in fondo – e, all'interno di ogni stato, per priorità, dalla più alta alla più bassa. Il menu di ordinamento nella barra dei filtri consente inoltre di ordinare per priorità, titolo o ultima modifica (dalla più recente).

Fai clic su un'attività per aprirla. Gli utenti con autorizzazioni di modifica possono anche fare clic sull'icona dello stato di un'attività per modificarne direttamente lo stato nell'elenco, ad esempio per contrassegnarla come completata.

Il pulsante **filtro** sopra l'elenco filtra le attività per titolo, stato, priorità o etichetta, con un'espressione [GOQL](../goql/) oppure con il [filtro avanzato](../lists/#advanced-filter). Selezionando più stati o priorità, vengono visualizzate le attività che hanno uno qualsiasi di essi, ad esempio tutte le attività aperte e bloccate.

## Modifica un'attività

La pagina dell'attività non dispone di una "modalità di modifica" separata come gli altri oggetti Gramps:

- Fai clic sul titolo per modificarlo. Premi Invio, fai clic su ✓ oppure fai clic altrove per salvare; premi Esc o fai clic su ✕ per annullare.
- Le modifiche allo stato e alla priorità vengono applicate immediatamente.
- Per modificare la descrizione o gli allegati, fai clic sul pulsante di modifica accanto all'intestazione della sezione. La descrizione viene salvata con il pulsante "salva" sotto di essa; la modifica degli allegati termina con **Fine**.
- Il pulsante del lucchetto stabilisce se l'attività è privata. La descrizione dell'attività avrà la stessa impostazione di privacy.

Gli utenti senza autorizzazioni di modifica vedono lo stato e la priorità come testo e le sezioni prive di contenuto sono nascoste.

Sotto il titolo, gli editor vedono altri due pulsanti: **Modifica fonte** apre la fonte che rappresenta l'attività, dove è possibile modificare le altre note, citazioni e gli attributi. **Elimina** elimina l'attività dopo una conferma e torna all'elenco delle attività; il messaggio visualizzato contiene un pulsante per annullare l'operazione e ripristinare l'attività.

## Modifica in blocco delle proprietà delle attività

Gli utenti con autorizzazioni di modifica vedono una casella di controllo su ogni riga dell'elenco delle attività. Seleziona le attività e usa **Imposta priorità** o **Imposta stato** sopra l'elenco per modificare contemporaneamente tutte le attività selezionate.

## Attività in Gramps Desktop

Quando aggiungi attività tramite Gramps Web, sia le fonti sia le note avranno l'etichetta `ToDo` associata, quindi le attività verranno visualizzate nel [To Do Notes Gramplet](https://gramps-project.org/wiki/index.php/Addon:ToDoNotesGramplet) desktop oltre che nel [rapporto To Do](https://gramps-project.org/wiki/index.php/Addon:ToDoReport).

Per aggiungere o modificare un'attività in Gramps Desktop, segui queste indicazioni

- Aggiungi una fonte con l'etichetta `ToDo` e il titolo dell'attività come titolo
- Facoltativamente, aggiungi alla fonte una nota con l'etichetta `ToDo`, il tipo "Da fare" e la descrizione come testo
- Aggiungi un attributo "Stato" e impostalo su "Aperta", "In corso", "Bloccata" o "Completata"
- Aggiungi un attributo "Priorità" e impostalo su 9 per bassa, 5 per media o 1 per alta (questi valori controintuitivi sono tratti dalla specifica iCalendar)
