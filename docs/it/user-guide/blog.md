---
title: Usa il blog integrato
description: Come scrivere e pubblicare storie sulla storia della tua famiglia con il blog integrato di Gramps Web.
---

Il blog è pensato per presentare storie sulla tua ricerca della storia familiare.

Nel database di Gramps, i post del blog sono rappresentati come fonti con una nota allegata, contenente il testo del blog e, facoltativamente, file multimediali per le immagini del post. Gramps Web tratta ogni fonte con un tag `Blog` come un articolo del blog.

## Aggiungere un post al blog

Il modo più rapido per scrivere un post è usare il modulo dedicato **Nuovo post del blog** in Gramps Web. Aprilo dal pulsante blu **+** nella pagina Blog oppure dal menu **Aggiungi** (icona più) nella barra superiore dell'app, scegliendo **Post del blog**.

Il modulo contiene i seguenti campi:

- **Titolo** – il titolo del post (obbligatorio)
- **Autore** – chi lo ha scritto
- **Contenuto** – un editor di testo avanzato per il post
- **File multimediali** – uno o più oggetti multimediali. Il primo diventa l'immagine di anteprima mostrata sopra il testo; tutti vengono visualizzati in una galleria sotto di esso.
- **Tag** e un interruttore **privato**, come per qualsiasi altro oggetto

Salvando il modulo vengono create automaticamente la fonte sottostante, la nota e il tag `Blog`, come descritto [di seguito](#relation-between-blog-and-sources).

### Aggiungere manualmente un post

Puoi anche creare un post costruendo personalmente gli oggetti sottostanti. Questo è l'unico modo per farlo in Gramps Desktop ([sincronizzato](../../administration/sync/) con Gramps Web) e i passaggi sono gli stessi in entrambe le applicazioni:

- Aggiungi una nuova fonte. Il titolo della fonte sarà il titolo del post del blog e l'autore della fonte sarà l'autore del post.
- Facoltativamente, associa la fonte a un archivio corrispondente al tuo blog di Gramps Web
- Aggiungi una nuova nota alla fonte. Scrivi il post del blog e copia il testo nella nota.
- Facoltativamente, aggiungi uno o più file multimediali alla fonte. Il primo file multimediale verrà utilizzato come immagine di anteprima del post, mostrata sopra il testo. Tutti i file multimediali verranno visualizzati sotto il testo come galleria.
- Aggiungi l'etichetta `Blog` alla fonte (creala se non esiste)

## Relazione tra blog e fonti

Poiché i post del blog sono semplicemente fonti, tutti gli articoli del blog vengono visualizzati anche nell'elenco delle fonti e compaiono come fonti nelle ricerche. Nella visualizzazione della fonte è presente un pulsante "mostra nel blog" che ti porterà alla visualizzazione del blog per quel post. L'URL del post del blog contiene anche l'ID Gramps della fonte corrispondente, quindi un articolo all'indirizzo `yourdomain.com/blog/S0123` corrisponde alla fonte all'indirizzo `yourdomain.com/source/S0123`.

In fondo a ogni post del blog è presente un pulsante "dettagli" che ti porterà alla visualizzazione della fonte.
