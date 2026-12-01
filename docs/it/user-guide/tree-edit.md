---
title: Modifica dell'albero genealogico
description: Come aggiungere direttamente genitori, figli, partner e fratelli nel grafico dell'albero genealogico di Gramps Web.
---

La vista Albero degli antenati offre un modo rapido per creare ed estendere la struttura del tuo albero genealogico direttamente dal grafico, senza uscire dalla vista dell'albero.

:::note
La modifica dell'albero è disponibile nelle schede Albero degli antenati, Albero dei discendenti, Grafico a clessidra e Grafico delle relazioni. Non è disponibile nel Grafico a ventaglio. Solo gli utenti con il ruolo Editor o superiore possono utilizzarla.
:::

## Entrare e uscire dalla modalità di modifica

Gli utenti con autorizzazioni di modifica vedono un pulsante fluttuante a forma di matita (in basso a destra) nelle pagine dei grafici supportati. Fai clic su di esso per entrare nella modalità di modifica oppure premi la scorciatoia da tastiera `e` [scorciatoia da tastiera](../shortcuts/). La barra dell'app mostrerà un indicatore della modalità di modifica.

Ogni modifica (aggiunta o collegamento di una persona) viene salvata immediatamente nel database quando viene confermata nella finestra di dialogo. Per uscire dalla modalità di modifica, fai clic sul pulsante di chiusura nella barra dell'app oppure passa a un'altra scheda del grafico.

:::note
Passare da una scheda del grafico a un'altra fa uscire automaticamente dalla modalità di modifica.
:::

## Aggiungere un familiare

In modalità di modifica, ogni scheda persona nel grafico mostra un piccolo pulsante **+**. Facendo clic su di esso si apre la finestra di dialogo **Aggiungi familiare** per quella persona, con una o due icone per ogni relazione disponibile:

- **Padre** – mostrato solo se la persona non ha ancora un padre nella sua famiglia genitoriale principale
- **Madre** – mostrato solo se la persona non ha ancora una madre nella sua famiglia genitoriale principale
- **Figlio**
- **Coniuge**

Ogni relazione offre due opzioni affiancate:

- **Icona del collegamento** – collega una persona esistente già presente nel database
- **Icona +** – crea una persona completamente nuova

## Collegare una persona esistente

Scegli l'icona del collegamento e cerca la persona per nome. Selezionala dai risultati per creare il collegamento familiare.

Per un **figlio**, puoi anche impostare il tipo di relazione con il padre e la madre (Biologico, Adottato, Figliastro, ecc.).

Per un **coniuge**, puoi impostare il tipo di relazione familiare (Sposati, Unione civile, Sconosciuto, ecc.).

## Creare una nuova persona

Scegli l'icona + per aprire un modulo di creazione minimale. I campi disponibili sono:

- **Nome** (nome e cognome)
- **Genere** (Sconosciuto, Maschio, Femmina, Altro)
- **Data e luogo di nascita**
- **Data e luogo di morte**

La nuova persona viene salvata e collegata immediatamente alla persona selezionata nel grafico.

## Limitazioni

La vista di modifica dell'albero serve a creare rapidamente lo scheletro di un albero genealogico. Usa la pagina dei dettagli della persona per tutto ciò che va oltre le informazioni di base: citazioni, note, contenuti multimediali, attributi, nomi alternativi, dettagli degli eventi esistenti, più famiglie genitoriali (qui è accessibile solo la famiglia principale) e gestione di più coniugi.

Usa **Dettagli della persona** (l'icona della scheda dell'account nella barra degli strumenti) per passare direttamente alla vista di modifica completa della persona attualmente centrata.
