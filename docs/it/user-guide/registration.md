---
title: Registrazione
description: Come registrare un nuovo account utente su un'istanza di Gramps Web e farlo abilitare dal proprietario dell'albero.
---

In un'installazione con un singolo albero, chiunque può registrare un nuovo account su un'istanza di Gramps Web, ma un proprietario del sito dovrà abilitarlo manualmente prima che possa essere utilizzato per effettuare l'accesso.

In un'installazione con più alberi, gli utenti hanno inoltre bisogno dell'ID dell'albero per registrarsi; in pratica, questo significa che possono registrarsi utilizzando un link di registrazione condiviso dal proprietario dell'albero.

## 1. Trovare il modulo di registrazione

Nel modulo di accesso sulla home page di Gramps Web, di solito è presente un link "Registra un nuovo account".

Se questo link non è presente, la registrazione è disabilitata su questo server oppure si tratta di un'installazione di Gramps Web con più alberi. In entrambi i casi, contatta il proprietario dell'albero, che può creare un account per te o inviarti un link di registrazione.

Se il server supporta l'accesso con un account esterno (come Google, Microsoft o il single sign-on della tua organizzazione), anche queste opzioni sono disponibili nella pagina di registrazione. Scegliendone una, il tuo account verrà creato senza password e senza la conferma dell'e-mail descritta di seguito. A meno che il server non assegni automaticamente i ruoli, l'account dovrà comunque essere abilitato dal proprietario dell'albero (passaggio 4).

Il proprietario dell'albero può trovare e copiare il link di registrazione nella sezione Settings/Administration.

## 2. Inviare il modulo di registrazione

Il modulo di registrazione contiene quattro campi obbligatori: nome utente, password, indirizzo e-mail e nome completo. Dopo aver compilato tutti e quattro i campi, fai clic su "submit" per avviare il processo di registrazione.


## 3. Confermare l'indirizzo e-mail

Dopo l'invio del modulo, all'indirizzo e-mail fornito verrà inviata un'e-mail automatica contenente un link di conferma dell'indirizzo e-mail. Facendo clic sul link, si aprirà una pagina di conferma.

Se l'e-mail di conferma non arriva (e hai controllato la cartella Spam), è possibile che l'e-mail non sia stata configurata correttamente dall'amministratore del server Gramps Web.

## 4. Abilitare l'account

Dopo la conferma dell'indirizzo e-mail, il proprietario dell'albero riceverà una notifica via e-mail e potrà abilitare il nuovo account utente accedendo alla sezione "User administration" nella pagina delle impostazioni (accessibile tramite l'icona utente nella barra superiore dell'app) e modificando il ruolo dell'utente da "disabled" a uno qualsiasi degli [altri ruoli](../../install_setup/users/).

Tieni presente che il nuovo utente *non* riceverà una notifica automatica dell'avvenuta abilitazione dell'account; pertanto, è consigliabile che l'amministratore lo informi personalmente.
