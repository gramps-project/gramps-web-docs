---
title: Importare file multimediali
description: Come caricare su Gramps Web i file multimediali di un albero genealogico importato come file ZIP e come vengono associati agli oggetti multimediali.
---

Se hai [importato un albero genealogico](../import/) e devi caricare i file multimediali corrispondenti, usa **Importa file multimediali** nella [pagina Importa](../import/), sotto l'importazione dell'albero genealogico. È necessario un file ZIP contenente i file multimediali mancanti. Il caricamento è possibile solo quando l'albero contiene oggetti multimediali, poiché i file vengono associati agli oggetti multimediali esistenti: un file di albero genealogico fa solo riferimento ai propri file multimediali, quindi devi importarlo prima.

I file vengono associati agli oggetti multimediali del tuo albero in uno dei due modi seguenti:

- **Tramite checksum.** Per gli oggetti multimediali che hanno un checksum, come nel caso degli alberi importati da Gramps Desktop, viene utilizzato il file con il checksum corrispondente, indipendentemente dal nome o dalla struttura delle cartelle nel file ZIP. Funziona solo se i checksum nel database di Gramps sono corretti, cosa garantita dall'esecuzione dello strumento di verifica e riparazione.
- **Tramite percorso o nome file.** Gli oggetti multimediali senza checksum, come avviene normalmente dopo un'importazione GEDCOM, vengono associati in base al percorso relativo memorizzato nell'oggetto multimediale. Se nessun file nel file ZIP presenta quel percorso, vengono associati solo in base al nome file, ignorando maiuscole e minuscole (a partire da Gramps Web API 3.26). Funziona anche per i percorsi assoluti provenienti da altri programmi, come `C:\Users\...\Family\grandpa.jpg`, quindi puoi semplicemente inserire tutti i file nel file ZIP. Un nome file viene utilizzato solo se è univoco, sia nel file ZIP sia tra gli oggetti multimediali che non hanno ancora un file.

Dopo il caricamento, il risultato indica per quanti oggetti multimediali è stato trovato un file ed elenca quelli per i quali il file ZIP non conteneva alcun file, mostrando il relativo ID Gramps e il percorso memorizzato. Usa questo elenco per trovare i file mancanti, quindi carica un altro file ZIP contenente solo questi file: i file già presenti sul server non vengono modificati.

Se diversi oggetti multimediali hanno lo stesso nome file in cartelle diverse, l'associazione tramite nome file non funziona. Ricrea la struttura delle cartelle indicata nei percorsi memorizzati all'interno del file ZIP oppure importa prima tutto in Gramps Desktop, che offre più opzioni per associare file multimediali esistenti a un albero importato, quindi passa a Gramps Web come descritto in [Passare da Gramps Desktop](../import/#coming-from-gramps-desktop).

## Stato dei file multimediali

La sezione **Dati** delle [impostazioni di amministrazione](../settings/) mostra:

- Il numero totale di oggetti multimediali nell'albero e se ad alcuni manca un checksum
- Il numero di oggetti multimediali il cui file associato manca dal server

Un segno di spunta verde indica che tutto è in ordine. Se vengono rilevati problemi, vengono mostrati i collegamenti agli oggetti interessati. I checksum mancanti si verificano in genere quando i dati sono stati importati da un formato come GEDCOM, che include riferimenti ai file multimediali ma non i file effettivi. I file mancanti possono essere caricati come descritto sopra.
