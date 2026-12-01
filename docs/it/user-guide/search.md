---
title: Ricerca
description: Come trovare persone, luoghi, fonti e altri record con la ricerca full-text di Gramps Web e la sintassi di ricerca.
---

La pagina di ricerca è accessibile facendo clic sull'icona della lente d'ingrandimento nella barra superiore dell'app oppure premendo la `s` [scorciatoia da tastiera](../shortcuts/).

## Ricerca full-text

Digita una query nel campo di ricerca. I risultati vengono visualizzati mentre digiti, a partire dal secondo carattere; premi Invio per cercare un singolo carattere. Gramps Web esegue la ricerca in tutti i tipi di oggetti – persone, famiglie, eventi, luoghi, fonti, citazioni, archivi, note e contenuti multimediali – e restituisce i risultati corrispondenti ordinati per rilevanza. Per cancellare la ricerca, fai clic sul pulsante di cancellazione nel campo oppure premi Esc.

Ogni risultato mostra il tipo di oggetto, il suo nome e alcuni dettagli, ad esempio la nascita e la morte di una persona, il matrimonio di una famiglia, l'autore di una fonte o la prima riga di una nota. Fai clic su un risultato qualsiasi per aprire la pagina dei dettagli corrispondente.

## Sintassi di ricerca

- **Tutte le parole devono corrispondere.** `Müller Berlin` trova gli oggetti che contengono entrambe le parole.
- **`or`** trova gli oggetti che contengono una delle due parole, ad esempio `Meyer or Maier`. Puoi anche digitare `and` tra le parole, ma non fa alcuna differenza.
- `or` si applica alle parole direttamente adiacenti: `Meyer or Maier Berlin` significa "(Meyer or Maier) and Berlin". Le parentesi non sono supportate.
- **Le virgolette** trovano una frase, ovvero le parole in quest'ordine: `"Johann Georg"`.
- **Carattere jolly:** un `*` finale corrisponde a qualsiasi desinenza, ad esempio `Mey*` corrisponde a "Meyer", "Meyers", "Meyerhofer" e così via. Funziona anche per le frasi: `"Johann Georg"*`.
- **L'ultima parola viene completata.** Se la query termina con una lettera o una cifra, viene cercata come se terminasse con `*`, quindi `Anna Smi` trova già "Anna Smith". Per cercare esattamente l'ultima parola, termina la query con uno spazio oppure racchiudi la parola tra virgolette. Lo stesso vale per i campi di ricerca dei selettori di oggetti e per la [mappa](../map/#search).
- `or` e `and` vengono riconosciuti indipendentemente dalle maiuscole e minuscole. Per cercare una di queste parole, racchiudila tra virgolette.
- Non è possibile escludere le parole; non esiste "not".

## Cosa trova la ricerca

- Gli accenti non devono corrispondere: "Müller" trova anche "Muller" e "muller" trova "Müller".
- Le famiglie e gli eventi vengono trovati anche in base ai nomi delle persone che ne fanno parte, ad esempio "Müller" trova le famiglie e gli eventi di tutte le persone chiamate Müller. Questi risultati vengono classificati sotto le corrispondenze dirette.
- I tipi standard vengono trovati in base ai relativi nomi nella lingua dell'interfaccia, ad esempio "Taufe" trova i battesimi nell'interfaccia in tedesco.
- I caratteri di sottolineatura separano le parole, quindi "microfilm" trova un file multimediale denominato `scanned_microfilm.png`.
- Gli utenti che non possono visualizzare i record privati non trovano oggetti tramite informazioni private, ad esempio una famiglia attraverso il nome di un membro privato.

## Filtraggio per tipo di oggetto

Sotto il campo di ricerca, i pulsanti di attivazione per ogni tipo di oggetto (Persone, Famiglie, Eventi, Luoghi, …) ti permettono di restringere i risultati a uno o più tipi specifici. Per impostazione predefinita vengono cercati tutti i tipi. L'attivazione di uno o più pulsanti limita i risultati esclusivamente a quei tipi.
