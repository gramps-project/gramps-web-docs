---
title: Etichette
description: Come creare etichette in Gramps Web, applicarle a persone e ad altri oggetti e filtrarli in base a esse.
---

Le etichette sono descrizioni che possono essere applicate a qualsiasi oggetto nel database di Gramps: persone, famiglie, eventi, luoghi, fonti, citazioni, archivi, note e contenuti multimediali. Sono utili per raggruppare e filtrare gli oggetti. Le etichette vengono memorizzate nel database dell'albero genealogico di Gramps e sono condivise tra tutti gli utenti; inoltre, sono completamente compatibili con le etichette create in Gramps Desktop.


## Gestione delle etichette

Le etichette vengono gestite dalla sezione **Etichette** delle [Impostazioni di amministrazione](../../administration/settings/#tags), disponibile solo agli utenti con il ruolo di proprietario o amministratore. Questa sezione mostra tutte le etichette esistenti e ti consente di:

- **Creare** una nuova etichetta usando il pulsante **Nuova etichetta**
- **Rinominare** un'etichetta usando l'icona di modifica (matita)
- **Cambiare il colore** di un'etichetta usando il selettore dei colori
- **Eliminare** un'etichetta usando l'icona di eliminazione

:::note
L'eliminazione di un'etichetta la rimuove da tutti gli oggetti a cui era stata applicata.
:::

## Applicazione delle etichette agli oggetti

Le etichette possono essere applicate a un oggetto o rimosse da esso nella relativa pagina dei dettagli quando sei in modalità di modifica. Per applicare un'etichetta a molti oggetti contemporaneamente, selezionali in un elenco e usa l'azione **Aggiungi etichetta** o **Rimuovi etichetta**; vedi [Elenchi](../lists/#tags-and-privacy).

Le etichette vengono visualizzate nella colonna **Etichette** degli elenchi e nei risultati di ricerca, nei segnalibri e nella cronologia. Se un elenco non mostra la colonna, abilitala nel selettore delle colonne.

## Filtraggio per etichetta

Tutte le [pagine degli elenchi di oggetti](../lists/) (Persone, Famiglie, Eventi, Luoghi, Fonti, Citazioni, Archivi, Note, Contenuti multimediali) includono un filtro per etichetta. Usalo per mostrare solo gli oggetti a cui è stata applicata una determinata etichetta.

## Etichette speciali

Due etichette hanno un significato speciale in Gramps Web:

- **`Blog`** – qualsiasi fonte contrassegnata con `Blog` viene trattata come un articolo del blog e appare nella vista [Blog](../blog/)
- **`ToDo`** – qualsiasi nota contrassegnata con `ToDo` viene trattata come un'attività di ricerca e appare nella vista [Attività](../tasks/)

Queste etichette vengono create automaticamente quando usi per la prima volta le funzionalità Blog o Attività. Rinominarle o eliminarle interromperà la funzionalità corrispondente.
