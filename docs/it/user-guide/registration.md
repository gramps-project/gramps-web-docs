---
title: Registrazione
description: Come registrare un nuovo account utente su un'istanza di Gramps Web e farlo abilitare dal proprietario dell'albero.
---

In un'installazione con un solo albero, chiunque può registrare un nuovo account su un'istanza di Gramps Web, ma dovrà essere abilitato manualmente dal proprietario del sito prima di poterlo usare per accedere.

In un'installazione con più alberi, gli utenti hanno inoltre bisogno dell'ID dell'albero per registrarsi; in pratica, questo significa che possono registrarsi usando un link di registrazione condiviso dal proprietario dell'albero.

## 1. Trova il modulo di registrazione

Nel modulo di accesso della home page di Gramps Web, di solito è presente un link "Registra nuovo account".

Se questo link manca, la registrazione è disabilitata su questo server oppure si tratta di un'installazione di Gramps Web con più alberi. In entrambi i casi, contatta il proprietario dell'albero, che può creare un account per te o inviarti un link di registrazione.

Se il server supporta l'accesso con un account esterno (come Google, Microsoft o il single sign-on della tua organizzazione), la pagina di registrazione offre anche queste opzioni. Scegliendone una, il tuo account viene creato senza password e senza la conferma dell'e-mail descritta di seguito. A meno che il server non assegni automaticamente i ruoli, l'account deve comunque essere abilitato dal proprietario dell'albero (passaggio 4).

Il proprietario dell'albero può trovare e copiare il link di registrazione in [Impostazioni > Gestisci utenti](../../administration/users/#registration-link-multi-tree-setup-only).

## 2. Invia il modulo di registrazione

Il modulo di registrazione contiene quattro campi obbligatori: nome utente, password, indirizzo e-mail e nome completo. Dopo aver compilato tutti e quattro i campi, fai clic su "invia" per avviare il processo di registrazione.


## 3. Conferma l'indirizzo e-mail

Dopo l'invio del modulo, all'indirizzo e-mail fornito verrà inviata un'e-mail automatica contenente un link di conferma dell'e-mail. Facendo clic su di esso si aprirà una pagina di conferma.

Se l'e-mail di conferma non arriva (e hai controllato la cartella Spam), è possibile che l'e-mail non sia stata configurata correttamente dall'amministratore del server di Gramps Web.

## 4. Abilita l'account

Dopo la conferma dell'indirizzo e-mail, il proprietario dell'albero riceverà una notifica via e-mail e potrà abilitare il nuovo account utente in **Impostazioni > Gestisci utenti**, dove è elencato in **Account in sospeso**, cambiando il ruolo dell'utente da "disabilitato" a uno qualsiasi degli [altri ruoli](../../install_setup/users/).

Tieni presente che il nuovo utente *non* riceverà una notifica automatica quando il suo account sarà stato abilitato, quindi è consigliabile che l'amministratore lo informi personalmente.
