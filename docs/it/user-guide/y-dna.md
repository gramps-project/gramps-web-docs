---
title: Utilizzare Gramps Web per l'analisi del DNA-Y
description: Come Gramps Web determina l'aplogruppo del DNA-Y di una persona a partire dai dati SNP grezzi e mostra la sua linea paterna nell'albero del cromosoma Y.
---

:::note[Nota]
Questa funzionalità richiede Gramps Web API versione 3.3.0 o successiva e il frontend di Gramps Web versione 25.9.0 o successiva.
:::

La vista del DNA-Y in Gramps Web può utilizzare i dati grezzi dei polimorfismi a singolo nucleotide (SNP) del cromosoma Y per determinare l'aplogruppo del DNA-Y più probabile di una persona e visualizzare gli antenati derivati nell'albero del cromosoma Y umano, insieme alle stime temporali.

## Come ottenere e memorizzare i dati SNP del DNA-Y

Per ottenere i dati SNP del DNA-Y, devi sottoporti a un test del DNA-Y tramite un servizio di analisi genetica. Il risultato è rappresentato da un insieme di mutazioni (SNP), ciascuna identificata da una stringa (ad esempio `R-BY44535`) e da un segno `+` o `-` che indica se la mutazione è presente o assente. Gramps Web si aspetta che la stringa di tutti gli SNP analizzati, nel formato `SNP1+, SNP2-, SNP3+,...`, venga memorizzata in un attributo della persona di tipo personalizzato `Y-DNA` (con distinzione tra maiuscole e minuscole). Puoi creare manualmente questo attributo in Gramps Web o Gramps Desktop, oppure accedere alla vista del DNA-Y in Gramps Web, fare clic sul pulsante blu "Aggiungi", selezionare la persona a cui aggiungere i dati e incollare la stringa degli SNP. In ogni caso, i dati verranno memorizzati come attributo della persona nel database di Gramps.

[Consulta qui sotto](#instructions-for-obtaining-snp-data-from-testing-services) le istruzioni su come ottenere i dati SNP da vari servizi di analisi.

## Come funziona

Quando una persona ha un attributo `Y-DNA` contenente i dati SNP, Gramps Web utilizza la libreria Python open source [yclade](https://github.com/DavidMStraub/yclade) per determinare la posizione più probabile della persona nell'albero del cromosoma Y umano. L'albero è stato creato dal progetto [YFull](https://www.yfull.com/) sulla base di decine di migliaia di test del DNA-Y. Tieni presente che Gramps Web utilizza una copia locale dell'albero di YFull, quindi nessun dato viene inviato a terze parti.

L'albero viene attraversato dalla radice alle foglie e, in corrispondenza di ogni nodo, gli SNP associati a quel nodo vengono confrontati con gli SNP della persona risultati positivi e negativi; quindi viene seguito il ramo appropriato.

Il risultato finale è una successione di cladi dalla radice dell'albero (l'[“Adamo” cromosomico Y](https://en.wikipedia.org/wiki/Y-chromosomal_Adam)) fino al clade più derivato compatibile con i dati SNP della persona. Ogni clade ha un'età stimata basata sulle età dei campioni nel database di YFull che appartengono a quel clade.

Poiché i cromosomi Y vengono ereditati dal padre al figlio, questa successione corrisponde a un estratto dell'ascendenza patrilineare della persona.

## Come interpretare i risultati

L'informazione più importante è l'aplogruppo più probabile della persona, mostrato nella parte superiore della pagina. Il nome è collegato alla pagina corrispondente sul sito web di [YFull](https://www.yfull.com/), che contiene ulteriori informazioni, come il Paese di origine dei campioni analizzati appartenenti a quell'aplogruppo.

Nell'albero degli antenati patrilineari mostrato in Gramps Web, il riquadro direttamente sopra la persona analizzata rappresenta l'antenato comune più recente (MRCA) di tutti i campioni analizzati appartenenti all'aplogruppo della persona. La data mostrata per questo antenato è la sua data di nascita approssimativa stimata. L'antenato sopra di lui è l'antenato in cui è comparsa per la prima volta la mutazione che definisce questo aplogruppo.

A causa del lento tasso di mutazione dei cromosomi Y, l'MRCA può risalire a molte centinaia di anni fa. Per gli aplogruppi rari (cioè gli aplogruppi per i quali finora sono state analizzate poche persone), può risalire persino a migliaia di anni fa.

Tra l'MRCA e la persona analizzata, il grafico mostra la linea paterna per quanto è documentata nel tuo albero: il padre, suo padre e così via, dal più antico al più recente. La linea tratteggiata sopra l'antenato documentato più antico rappresenta le generazioni non documentate, con una stima del loro numero. Vengono seguiti solo i padri biologici: la linea si interrompe in corrispondenza di un padre adottivo o di un patrigno, poiché non hanno trasmesso il cromosoma Y. Fai clic su una persona nella linea per aprire la sua pagina.

L'icona presente in ogni riquadro del clade apre quel clade sul sito web di YFull.

## Dati privati del DNA-Y

Le finestre di dialogo per aggiungere e modificare i dati del DNA-Y hanno un interruttore **Privato**. I dati privati del DNA-Y sono nascosti agli utenti che non possono visualizzare i record privati. Consulta [Record privati](../privacy/).


## Istruzioni per ottenere i dati SNP dai servizi di analisi

### [YSEQ](https://www.yseq.net/)

Dopo aver effettuato l'accesso a "My Account", vai a "My Results / View my Alleles" e scorri fino in fondo alla pagina. Il campo di testo " Allele list compact" è stato aggiunto appositamente per Gramps Web e presenta esattamente il formato corretto per essere incollato nell'attributo `Y-DNA`.
