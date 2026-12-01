---
title: Notifiche
description: Come seguire le modifiche apportate da altri utenti e lo stato delle attività in background, come importazioni e report, nelle notifiche di Gramps Web.
---

La campanella nella barra dell'app in alto apre le notifiche. Un badge sulla campanella mostra il numero di notifiche non lette. Il menu elenca le attività in esecuzione e le notifiche più recenti; **Mostra tutto** apre il registro completo delle notifiche. Sugli schermi piccoli, la campanella apre direttamente il registro.

Le notifiche riguardano:

- **Modifiche apportate da altri utenti.** Quando altri utenti modificano l'albero mentre stai usando Gramps Web, una notifica indica chi ha modificato cosa, ad esempio "Modifica persona" o "12 modifiche". Fai clic per aprire la modifica nella [cronologia delle revisioni](../revisions/). Le modifiche che non hanno un utente Gramps Web, come quelle apportate direttamente a un database condiviso con Gramps Desktop, vengono mostrate senza nome. Questa funzione è disponibile solo per gli utenti che possono visualizzare la cronologia delle revisioni (membri e livelli superiori).
- **Attività in background** – come importazioni ed esportazioni, generazione di report, riconoscimento del testo tramite OCR, aggiornamenti del database, eliminazione o modifica di molti oggetti e ricostruzione degli indici di ricerca – con il relativo stato (ad esempio in attesa, avviata, in corso) e una notifica al completamento o in caso di errore.
- **Errori** che si sono verificati durante la sessione – richieste API non riuscite, errori delle attività in background, errori di salvataggio o errori a livello di browser.

Le esportazioni e gli archivi multimediali completati possono essere scaricati dalla relativa notifica, anche dopo che hai lasciato la [pagina Esporta](../../administration/export/).

Alcune notifiche includono dettagli strutturati, come il messaggio di errore di un'attività non riuscita. Facendo clic su una voce di questo tipo nel registro delle notifiche si apre una finestra di dialogo con una suddivisione dei dati dell'errore e un pulsante **Copia JSON**. È utile quando segnali un bug, perché il JSON contiene le informazioni esatte sull'errore provenienti dal server.

Usa **Cancella tutto** nel registro delle notifiche per eliminare tutte le notifiche.

Le attività che modificano l'intero albero, come un'importazione, un ripristino, l'eliminazione di tutti gli oggetti o la ricostruzione dell'indice di ricerca, non possono essere eseguite contemporaneamente. Se ne avvii una mentre un'altra è in esecuzione, un messaggio indica che un'altra attività è già in esecuzione su questo albero e l'attività in corso viene mostrata con il relativo avanzamento.

:::note
Le notifiche vengono memorizzate solo in memoria e vengono cancellate quando ricarichi la pagina. Gramps Web verifica la presenza di modifiche apportate da altri utenti solo mentre è aperto, quindi le modifiche apportate mentre eri assente non vengono segnalate; per queste, consulta la [cronologia delle revisioni](../revisions/).
:::
