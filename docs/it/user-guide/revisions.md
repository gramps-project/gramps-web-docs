---
title: Cronologia delle revisioni
description: Come visualizzare la cronologia di tutte le modifiche apportate al tuo albero genealogico in Gramps Web e annullarle.
---

La visualizzazione della cronologia delle revisioni mostra tutte le modifiche apportate all'albero genealogico.

La visualizzazione elenco mostra le modifiche raggruppate per «transazioni». Una transazione è un gruppo di una o più aggiunte, eliminazioni o modifiche agli oggetti di Gramps. Ad esempio, l'aggiunta di una nuova famiglia con due persone esistenti come padre e madre genera una transazione con un oggetto famiglia aggiunto e due oggetti persona modificati (perché contengono il collegamento al nuovo oggetto famiglia).

Facendo clic su una transazione si apre la visualizzazione dei dettagli della transazione. Questa contiene l'elenco delle singole aggiunte, eliminazioni e modifiche per oggetto di Gramps.

Selezionando una singola modifica si apre una visualizzazione della rappresentazione JSON grezza dell'oggetto Gramps, con le aggiunte e le eliminazioni evidenziate rispettivamente in verde e rosso. Un pulsante sopra il diff ti porta direttamente alla pagina dell'oggetto.

## Revisioni di un singolo oggetto

Per visualizzare la cronologia di una persona, famiglia, evento o altro oggetto specifico, apri la relativa pagina e passa alla scheda **Revisioni**. La scheda elenca ogni modifica apportata all'oggetto, dalla più recente alla meno recente, indicando il tipo di modifica (aggiunto, aggiornato o eliminato), l'utente che l'ha apportata e quando. Facendo clic su una voce si apre la transazione a cui appartiene, dove puoi esaminare il diff o annullarla.

Fai clic su **Mostra altro** per caricare le voci meno recenti; per gli oggetti con una cronologia molto lunga vengono mostrate solo le revisioni più recenti. Per gli oggetti modificati l'ultima volta prima che venisse registrata la cronologia delle revisioni, la scheda mostra solo l'ora dell'ultima modifica.

:::note
La scheda Revisioni è visibile ai membri e ai ruoli superiori e richiede Gramps Web API versione 3.22 o successive.
:::

## Annullamento di una revisione

Nella pagina dei dettagli della transazione, un pulsante **Annulla** consente di annullare la transazione. Facendo clic, viene verificato se l'annullamento può essere eseguito senza problemi.

**Annullamento senza conflitti** – se nessuno degli oggetti interessati dalla transazione è stato modificato in seguito, l'annullamento può procedere senza rischi. Viene mostrata una finestra di dialogo di conferma e facendo clic su **Annulla** la transazione viene annullata.

**Annullamento forzato necessario** – se uno o più oggetti interessati sono stati modificati da una transazione successiva, non è possibile eseguire un annullamento senza conflitti. La finestra di dialogo avvisa che forzare l'annullamento può causare incoerenze nei dati, poiché le modifiche successive che dipendono dagli oggetti in questione verranno conservate così come sono, anche se gli oggetti sottostanti vengono ripristinati. Puoi quindi annullare l'operazione oppure fare clic su **Forza annullamento** per procedere comunque.

In entrambi i casi, l'annullamento viene eseguito come attività in background e viene mostrato un indicatore di avanzamento.
