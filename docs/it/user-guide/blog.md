---
title: Usa il blog integrato
description: Come scrivere e pubblicare storie sulla storia della tua famiglia con il blog integrato di Gramps Web.
---

Il blog è pensato per presentare storie sulla tua ricerca della storia familiare.

Nel database di Gramps, i post del blog sono rappresentati come fonti con una nota allegata, contenente il testo del blog e, facoltativamente, file multimediali per le immagini del post del blog. Gramps Web considera ogni fonte con un tag `Blog` come un articolo del blog.

## Aggiungere un post del blog

Il modo più rapido per scrivere un post è utilizzare il modulo dedicato **Nuovo post del blog** in Gramps Web. Aprilo dal pulsante blu **+** nella pagina del blog oppure dal menu **Aggiungi** (icona più) nella barra dell'app in alto, selezionando **Post del blog**.

Il modulo contiene i seguenti campi:

- **Titolo** – il titolo del post (obbligatorio)
- **Autore** – chi ha scritto il post
- **Data** – la data del post, che ne determina la posizione nel blog. Modificare il post in seguito non cambia questo valore.
- **Contenuto** – un editor rich text per il post
- **File multimediali** – uno o più oggetti multimediali. Il primo diventa l'immagine di anteprima mostrata sopra il testo; tutti vengono visualizzati in una galleria sotto di esso.
- **Tag** e un interruttore **privato**, come per qualsiasi altro oggetto

Salvando il modulo vengono create automaticamente la fonte sottostante, la nota e il tag `Blog`, come descritto [di seguito](#relazione-tra-blog-e-fonti).

Per modificare o eliminare un post, aprilo in modalità di modifica. Eliminando un post viene eliminata la relativa fonte, ma la nota con il testo viene mantenuta.

### Aggiungere manualmente un post

Puoi anche creare un post costruendo manualmente gli oggetti sottostanti. Questo è l'unico modo per farlo in Gramps Desktop ([sincronizzato](../../administration/sync/) con Gramps Web); i passaggi sono gli stessi in entrambe le applicazioni:

- Aggiungi una nuova fonte. Il titolo della fonte sarà il titolo del post del blog, mentre l'autore della fonte sarà l'autore del post.
- Facoltativamente, associa la fonte a un archivio corrispondente al tuo blog di Gramps Web
- Aggiungi una nuova nota alla fonte. Scrivi il post del blog e copia il testo nella nota.
- Facoltativamente, aggiungi uno o più file multimediali alla fonte. Il primo file multimediale verrà utilizzato come immagine di anteprima del post, mostrata sopra il testo. Tutti i file multimediali verranno visualizzati sotto il testo come galleria.
- Aggiungi l'etichetta `Blog` alla fonte (creala se non esiste)
- Facoltativamente, aggiungi un attributo `Date` alla fonte con la data del post, ad esempio `2026-12-24`. In sua assenza, viene utilizzata la data dell'ultima modifica della fonte.

## Relazione tra blog e fonti

Poiché i post del blog sono semplicemente fonti, tutti gli articoli del blog compaiono anche nell'elenco delle fonti e nei risultati delle ricerche come fonti. Nella vista della fonte è presente un pulsante "mostra nel blog" che ti porterà alla vista del blog per quel post. L'URL del post del blog contiene anche l'ID Gramps della fonte corrispondente, quindi un articolo all'indirizzo `yourdomain.com/blog/S0123` corrisponde alla fonte all'indirizzo `yourdomain.com/source/S0123`.

In fondo a ogni post del blog è presente un pulsante "dettagli" che ti porterà alla vista della fonte.
