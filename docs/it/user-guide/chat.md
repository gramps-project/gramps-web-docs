---
title: Utilizzare l'assistente AI
description: Come porre domande all'assistente AI di Gramps Web sul tuo albero genealogico e lasciargli proporre modifiche.
---

La vista **Assistente** in Gramps Web (se abilitata nella tua installazione) consente di accedere a un assistente AI che risponde alle domande sul tuo albero genealogico.

:::caution
Come per qualsiasi assistente AI, le risposte possono essere errate. Usa i link nella risposta per verificare i record su cui si basa.
:::

## Come funziona

L'assistente non conosce in anticipo il tuo albero. Per rispondere a una domanda, un modello linguistico di grandi dimensioni cerca i record di cui ha bisogno, proprio come faresti tu:

- cerca nell'albero con la [ricerca full-text](../search/),
- filtra persone, eventi e famiglie in base a criteri quali nomi, date, luoghi o numero di figli,
- trova antenati, discendenti e altri parenti di una persona, indicando il loro rapporto di parentela,
- legge i record completi di persone, famiglie, eventi, luoghi e note.

Poi risponde in base ai record trovati, con link ai relativi record. Mentre lavora, vengono mostrati gli strumenti che sta utilizzando, così puoi seguire il processo. Le domande che richiedono più tempo vengono eseguite in background: puoi spostarti altrove e tornare in seguito.

L'assistente risponde solo in base al tuo albero, non alle conoscenze generali del modello linguistico, nemmeno per quanto riguarda persone famose. Se nell'albero non è registrato qualcosa, lo dice, menzionando le informazioni correlate che ha trovato, ad esempio in una nota. Vede solo ciò che ti è consentito vedere: i link ai record privati vengono mostrati come testo normale agli utenti che non possono visualizzarli.

Le domande successive mantengono il contesto delle domande precedenti nella stessa conversazione, quindi puoi chiedere «E quando è morto?» dopo aver chiesto informazioni su una persona.

## Cosa puoi chiedere

- **Informazioni sulle persone**: «Quando è nata Mary Smith?» oppure «Quali sono i nomi dei figli di John Doe?»
- **Parenti**: «Chi sono i nonni di Jane Smith?» oppure «Quali discendenti di Johann Meyer sono emigrati in America?»
- **Ricerche con criteri**: «Chi è nato a Londra dopo il 1850?», «Elenca i matrimoni tra il 1920 e il 1950» oppure «Quali coppie hanno avuto cinque o più figli?»
- **Luoghi**: «Quali eventi sono avvenuti a Parigi?» oppure «Chi è nato in Danimarca?» – sono inclusi i luoghi all'interno di un luogo più grande.
- **Note**: «Cosa dicono le note sulla fattoria della famiglia Meyer?»

Le domande che richiedono l'intero albero in una sola volta, come «Qual è il nome più comune?», funzionano meno bene, poiché l'assistente vede solo un numero limitato di record per ogni ricerca.

## Chiedere informazioni sulle immagini

Se l'amministratore del server l'ha abilitata, la casella di richiesta contiene un pulsante per allegare immagini. Puoi anche incollare un'immagine o trascinare i file immagine nella casella di richiesta. A una domanda possono essere allegate fino a quattro immagini, ad esempio la scansione di un atto parrocchiale per chiedere «Chi è menzionato in questo atto e si trova nel mio albero?».

Le immagini vengono inviate solo insieme alla domanda a cui sono allegate. Le domande successive possono fare riferimento a ciò che l'assistente ha detto su di esse, ma non alle immagini stesse; quindi, se necessario, allegale di nuovo. Se il tuo albero ha un limite per l'utilizzo dell'AI, ogni immagine viene conteggiata come una domanda aggiuntiva.

## Consentire all'assistente di modificare il tuo albero

Se l'amministratore del server l'ha abilitata, gli editor, i proprietari e gli amministratori possono chiedere all'assistente di modificare l'albero, ad esempio «Aggiungi un battesimo il 3 maggio 1802 a St. Mary's per Johann Meyer» oppure «Correggi l'anno di nascita di Anna Smith: dovrebbe essere il 1871».

L'assistente non modifica mai nulla autonomamente. Risponde con una scheda **Modifiche proposte** che elenca ogni record che aggiungerebbe, modificherebbe o eliminerebbe, con i vecchi valori barrati e quelli nuovi evidenziati. Non accade nulla finché non fai clic su **Applica**. Le modifiche vengono quindi effettuate in un unico passaggio e puoi annullarle come qualsiasi altra modifica, dal messaggio che viene visualizzato oppure nella [cronologia delle revisioni](../revisions/).

Controlla attentamente una proposta prima di applicarla, in particolare che l'assistente abbia scelto la persona corretta e che non abbia aggiunto un nuovo record (come un luogo o una fonte) già esistente nel tuo albero con un nome leggermente diverso. Se una proposta non è del tutto corretta, indica cosa modificare e l'assistente formulerà una nuova proposta.

Dopo aver applicato una proposta, non è più possibile applicare le proposte precedenti nella stessa conversazione, poiché erano state create per l'albero nella sua versione precedente. Lo stesso accade se nel frattempo è stato modificato uno dei record interessati.

## Consigli per porre domande

- **Indica le persone per nome.** L'assistente non sa chi sei né chi sia la tua persona principale, quindi invece di «mia nonna» chiedi informazioni sulla «nonna di Anna Smith (nata nel 1950)». Puoi anche usare gli ID Gramps, ad esempio «i figli di I0042».
- **Sii specifico** quando i nomi sono comuni: «Quando si è sposato John Smith, nato nel 1850 a Boston?» è meglio di «Quando si è sposato John Smith?»
- **Usa la tua lingua.** Puoi porre domande nella tua lingua e ricevere risposte nella stessa lingua.
- **Ripeti la domanda in modo diverso** se una risposta sembra incompleta, ad esempio indicando il luogo o il periodo di tempo che ti interessa.

:::tip
Condividi con la comunità la tua esperienza sulle cose che funzionano e quelle che non funzionano.
:::
