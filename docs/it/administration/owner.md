---
title: Crea un account per il proprietario dell'albero
description: Come creare il primo account amministratore o proprietario dell'albero di una nuova istanza di Gramps Web, per configurazioni con un singolo albero o con più alberi.
---

Prima di poter iniziare a usare Gramps Web, devi creare un account per il proprietario dell'albero. Se non esiste alcun account utente per un determinato albero, verrà mostrato un modulo per creare un account. Il modulo dipende dal fatto che la configurazione del server preveda un singolo albero o più alberi.

## Configurazione con un singolo albero: crea l'account amministratore

Su un server con una configurazione a singolo albero, quando non esiste ancora alcun account utente, aprendo Gramps Web viene mostrato un modulo per creare un account amministratore. L'utente amministratore sarà sia il proprietario dell'albero (singolo) sia l'amministratore dell'installazione. Il modulo consente anche di impostare la configurazione e-mail necessaria per le notifiche via e-mail (ad es. per reimpostare la password di un utente). Se la configurazione e-mail è già stata aggiunta tramite un file di configurazione o variabili d'ambiente sul server, questa parte del modulo può essere lasciata vuota.

La password deve essere inserita due volte; il modulo può essere inviato solo quando le due immissioni corrispondono.

Se l'istanza è già stata configurata, aprendo l'indirizzo del modulo verrà mostrato un messaggio che ti chiede di accedere con un account esistente.

## Configurazione con più alberi: crea l'account amministratore

In una configurazione con più alberi, lo stesso modulo per creare un account amministratore verrà mostrato se non esistono utenti *in alcun albero*, ovvero quando il server è appena stato creato.

## Configurazione con più alberi: crea l'account del proprietario dell'albero

In una configurazione con più alberi, ogni utente è associato a un singolo albero. Anche se esistono già utenti in altri alberi, è possibile creare un proprietario dell'albero nell'interfaccia web se non esiste ancora alcun proprietario *per questo albero*.

Tuttavia, il modulo per la creazione del proprietario non verrà visualizzato automaticamente nella pagina iniziale di Gramps Web, che è la stessa per tutti gli alberi. Puoi invece raggiungerlo all'indirizzo `https://my-gramps-instance/firstrun/my-tree-id`, dove  `https://my-gramps-instance` è l'indirizzo di base della tua installazione di Gramps Web e `my-tree-id` è l'ID del tuo albero.

Una possibile procedura per un amministratore del sito per creare un nuovo albero consiste nel

- Creare un albero tramite l'API REST, ottenendo l'ID dell'albero appena creato
- Condividere il link al modulo per la creazione del proprietario con l'ID dell'albero appropriato con il potenziale proprietario dell'albero

Il modulo per la creazione del proprietario dell'albero è analogo al modulo per la creazione dell'amministratore descritto sopra, tranne per il fatto che non consente di modificare la configurazione e-mail (operazione consentita solo agli amministratori).
