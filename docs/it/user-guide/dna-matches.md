---
title: Lavorare con le corrispondenze del DNA
description: Come inserire, visualizzare e modificare i dati delle corrispondenze del DNA autosomico in Gramps Web e come confrontare le stime delle relazioni con il tuo albero.
---

Le corrispondenze del DNA sono segmenti di DNA che coincidono tra due individui, identificati dalla presenza di marcatori, i cosiddetti SNP (l'acronimo di polimorfismi a singolo nucleotide, pronunciato &ldquo;snips&rdquo;).

Per ottenere questi dati, devi avere accesso a un test del DNA caricato in un database di corrispondenze che consenta di visualizzare i dati delle corrispondenze tra segmenti di DNA (ad es. MyHeritage, Gedmatch, FamilytreeDNA). Gramps Web non esegue direttamente le corrispondenze, poiché ha accesso solo ai dati che carichi.

## Inserimento dei dati delle corrispondenze del DNA

Per inserire i dati delle corrispondenze del DNA, devi disporre delle [autorizzazioni di modifica](../../install_setup/users/), poiché i dati vengono memorizzati come nota nel database di Gramps. La vista del DNA, accessibile dal menu principale, offre un modo pratico per inserire questi dati nel formato corretto.

Per inserire una nuova corrispondenza, fai clic sul pulsante + nell'angolo inferiore destro. Nella finestra di dialogo che si apre, seleziona i due individui. Tieni presente che il &ldquo;Primo individuo&rdquo; e il &ldquo;Secondo individuo&rdquo; vengono trattati in modo diverso: la corrispondenza viene memorizzata come un'associazione dal primo al secondo individuo. Solo il primo individuo sarà selezionabile nella vista delle corrispondenze del DNA e nel browser dei cromosomi. In genere, il primo individuo è quello al cui test del DNA hai accesso e il secondo individuo è un parente più lontano.

Se il secondo individuo non è presente nel database, devi prima crearlo utilizzando il pulsante &ldquo;Crea individuo&rdquo; nell'angolo superiore destro dell'interfaccia utente. Dopo aver creato l'individuo, puoi tornare alla vista delle corrispondenze del DNA e selezionare l'individuo appena creato.

Successivamente, incolla i dati grezzi nel campo di testo. I dati devono essere una tabella di corrispondenze separata da virgole o tabulazioni, che in genere contiene il numero del cromosoma, la posizione iniziale e finale della corrispondenza, il numero di SNP nella corrispondenza e la lunghezza della corrispondenza in unità di centimorgan (cM). Puoi anche trascinare un file con i dati delle corrispondenze nel campo di testo.

Un esempio minimo di tale tabella è:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Se il formato è valido, sotto il campo di testo viene mostrata un'anteprima sotto forma di tabella. 

Infine, fai clic sul pulsante &ldquo;Salva&rdquo; per memorizzare la corrispondenza nel database.

## Visualizzazione dei dati delle corrispondenze del DNA

La vista delle corrispondenze del DNA dispone di un menu a discesa che consente di selezionare ogni individuo del database con una corrispondenza del DNA associata. Dopo aver selezionato un individuo, le sue corrispondenze vengono elencate in una tabella: il nome della corrispondenza, la relazione con l'individuo selezionato, la lunghezza totale del DNA condiviso in centimorgan (cM), il numero di segmenti condivisi e la lunghezza del più grande di questi segmenti.

Per le corrispondenze già collocate nell'albero, la colonna della relazione mostra la relazione registrata nell'albero (determinata automaticamente dal database di Gramps). Per le corrispondenze che non sono imparentate con l'individuo selezionato nell'albero, mostra la relazione stimata in base al DNA condiviso, contrassegnata con "≈".

Facendo clic su una corrispondenza si apre la relativa pagina, con un riepilogo del DNA condiviso, la [stima della relazione](#relationship-estimate), un grafico della relazione nell'albero e l'elenco dei segmenti. Ogni segmento indica se si trova sul ramo paterno o materno. Il ramo può essere inserito manualmente (fornendo una `P` per paterno o una `M` per materno in una colonna denominata `Side` nei dati grezzi) oppure determinato automaticamente in base all'antenato comune più recente. Il pulsante di download accanto ai segmenti li salva come file CSV nel formato accettato dalla finestra di dialogo delle corrispondenze.

## Stima della relazione

Il DNA condiviso non è una prova di una relazione specifica: la quantità di DNA condivisa da due parenti varia molto e relazioni diverse si sovrappongono. Gramps Web mostra quindi un intervallo di possibili relazioni con le relative probabilità, calcolate in base al numero e alla lunghezza dei segmenti condivisi (richiede Gramps Web API 3.26 o versione successiva).

Le relazioni sono raggruppate in base al loro *grado*:

- **Genitore o figlio** e **Fratello o sorella germano** vengono mostrati separatamente.
- **Parente di grado 2** include fratellastri, nonni e nipoti, nonché zii, zie e nipoti.
- **Parente di grado 3** include cugini di primo grado, bisnonni, prozii e prozie, nonché zii e zie acquisiti tramite un solo genitore.
- Ogni grado successivo corrisponde all'incirca a una generazione in più di distanza; ad esempio, i cugini di primo grado una volta rimossi sono di grado 4 e i cugini di secondo grado sono di grado 5. Il grado 9 e quelli successivi vengono raggruppati come "9+".

Le relazioni dello stesso grado condividono in media all'incirca la stessa quantità di DNA, quindi il solo DNA non può distinguerle. Usa l'età delle persone per scegliere tra loro: un parente di grado 2 di 30 anni rispetto a una persona di 60 anni è più probabilmente una nipote che una nonna.

La stima è più affidabile per i parenti stretti. Per le relazioni lontane, le corrispondenze condividono solo pochi segmenti e le probabilità si distribuiscono su diversi gradi.

### Verifica dell'albero rispetto al DNA

Se la corrispondenza è collocata nell'albero, Gramps Web verifica se il DNA condiviso è compatibile con la relazione registrata. Se il DNA è molto improbabile per quella relazione, nella tabella delle corrispondenze viene mostrata un'icona di avviso e nella pagina della corrispondenza viene visualizzato un avviso. Il numero tra parentesi, ad es. "1 : 500", confronta la probabilità del DNA per la relazione registrata con quella per la relazione più probabile.

Un avviso è un motivo per esaminare più attentamente la situazione, non una prova di errore. Le cause comuni sono:

- un errore nell'albero, ad esempio un genitore errato;
- una genitorialità attribuita erroneamente, ad esempio un'adozione sconosciuta o un padre biologico diverso;
- dati delle corrispondenze incompleti, ad esempio se dal servizio di test sono stati copiati solo i segmenti al di sopra di una soglia elevata;
- relazioni attraverso più di una linea, ad esempio persone imparentate sia tramite la madre sia tramite il padre ("collasso del pedigree"), che condividono più DNA del previsto.

Le relazioni non biologiche, come quelle attraverso un'adozione, non vengono verificate.

## Modifica di una corrispondenza

Per modificare una corrispondenza, apri la relativa pagina e fai clic sul pulsante di modifica oppure premi `e`. Tieni presente che puoi modificare i dati grezzi, ma non gli individui associati alla corrispondenza: se vuoi cambiare gli individui, devi eliminare la corrispondenza e crearne una nuova.

## Corrispondenze private

Le finestre di dialogo per aggiungere e modificare una corrispondenza dispongono di un'opzione **Privata**. Una corrispondenza privata, inclusi i relativi segmenti, è nascosta agli utenti che non possono visualizzare i record privati. Le corrispondenze private sono contrassegnate da un lucchetto per tutti gli altri utenti. Consulta [Record privati](../privacy/) per maggiori informazioni sulla privacy.

## Utilizzo dei dati delle corrispondenze in Gramps Desktop

I dati delle corrispondenze del DNA vengono memorizzati come nota nel database di Gramps. Il formato è compatibile con l'[estensione Mappa dei segmenti del DNA](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet) disponibile per Gramps Desktop. La relativa pagina wiki contiene maggiori dettagli su come ottenere i dati, come interpretarli e come inserirli in Gramps.

:::note
Gramps Web API v2.8.0 ha introdotto alcune modifiche per accettare una gamma più ampia di dati grezzi delle corrispondenze del DNA, non ancora disponibile nell'estensione di Gramps Desktop. L'estensione di Gramps Desktop verrà aggiornata in futuro per supportare gli stessi formati.
:::
