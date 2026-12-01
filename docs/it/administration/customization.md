---
title: Personalizzare l'albero
description: Come i proprietari dell'albero possono modificare il nome, i colori, il titolo dell'app e la home page di un albero di Gramps Web per tutti gli utenti.
---

I proprietari e gli amministratori dell'albero possono adattare il nome e l'aspetto dell'albero, così come la sua home page, per tutti gli utenti. Queste impostazioni si trovano nelle sezioni **Impostazioni dell'albero** e **Personalizzazione** delle [Impostazioni di amministrazione](../settings/).

## Nome dell'albero genealogico

:::note
La ridenominazione dell'albero funziona solo in una [configurazione multi-albero](../../install_setup/multi-tree/) o quando `TREE_ID` è impostato esplicitamente nella [configurazione del server](../../install_setup/configuration/). In un'installazione predefinita con un solo albero e senza `TREE_ID`, questa operazione genererà un errore.
:::

Questa opzione consente di modificare il nome del database dell'albero genealogico sottostante di Gramps. Inserisci un nuovo nome e fai clic su **Rinomina** per applicarlo.

:::tip
Se vuoi solo modificare il nome visualizzato nella barra dell'app senza rinominare il database, usa invece l'impostazione [Titolo dell'app](#app-title).
:::

## Informazioni sul ricercatore

Imposta il nome, l'indirizzo e i dati di contatto del ricercatore principale. Queste informazioni vengono incorporate nelle esportazioni (ad es. nei file GEDCOM).

## Colori del tema

Imposta un **colore principale** e un **colore di accento** personalizzati per l'interfaccia di Gramps Web. Questi colori vengono applicati a tutti gli utenti di questo albero e diventano effettivi immediatamente dopo il salvataggio.

Usa i selettori dei colori per scegliere i colori, quindi fai clic su **Salva**. Fai clic su **Reimposta** per ripristinare i valori predefiniti.

## Titolo dell'app

Imposta un titolo personalizzato per l'applicazione. Se impostato, sostituisce il nome dell'albero genealogico nella barra del titolo del browser e nella barra superiore dell'app.

Inserisci un titolo e fai clic su **Salva**. Lascia il campo vuoto per usare il valore predefinito (il nome dell'albero genealogico).

## Nota della home page

Seleziona un oggetto **Nota** di Gramps da visualizzare nella home page della dashboard. Il contenuto della nota viene visualizzato sotto le colonne principali della dashboard ed è visibile a tutti gli utenti che hanno accesso all'albero.

Usa il selettore degli oggetti per cercare e selezionare una nota, quindi salva. Fai clic su **Rimuovi** per cancellare la nota attuale della home page.

## Immagine della home page

Seleziona un oggetto **Media** di Gramps da visualizzare come immagine nella home page della dashboard. Se combinata con una nota della home page, l'immagine viene visualizzata accanto al testo della nota. Senza una nota, viene visualizzata solo l'immagine.

Usa il selettore degli oggetti per cercare e selezionare un oggetto multimediale, quindi salva. Fai clic su **Rimuovi** per cancellare l'immagine attuale della home page.

## Impostazioni di esportazione/importazione

Le impostazioni a livello di albero (titolo dell'app, colori del tema, nota/immagine della home page, ecc.) possono essere esportate come file JSON per il backup o per copiarle in un'altra istanza di Gramps Web.

- Fai clic su **Esporta impostazioni** per scaricare le impostazioni attuali come file JSON.
- Fai clic su **Importa impostazioni dell'albero** per caricare un file JSON esportato in precedenza e applicare le impostazioni.
