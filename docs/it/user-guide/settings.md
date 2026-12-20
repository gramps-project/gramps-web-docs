---
title: Impostazioni utente
description: Come modificare il tuo account, la password, i metodi di accesso, la lingua, il tema e le preferenze dell'albero genealogico in Gramps Web e ottenere un token API.
---

Le Impostazioni utente sono accessibili tramite l'icona dell'utente nella barra superiore dell'app, quindi **Impostazioni utente**. La pagina è organizzata in sezioni comprimibili. Le modifiche hanno effetto immediato, salvo diversa indicazione.

:::note
Le modifiche nelle Impostazioni utente riguardano solo il tuo account. Le impostazioni che riguardano tutti gli utenti dell'albero sono gestite nelle [Impostazioni di amministrazione](../../administration/settings/).
:::

## Account

Include le informazioni del tuo profilo, le credenziali e la sicurezza del tuo account.

### Informazioni utente

Mostra il tuo **nome utente** e il tuo **ruolo utente** attuale (ad es. Ospite, Membro, Editor). Questi dati sono di sola lettura.

### Modifica e-mail

Inserisci un nuovo indirizzo e-mail e fai clic su **Invia** per aggiornare l'indirizzo associato al tuo account. L'indirizzo e-mail viene utilizzato per reimpostare la password e per le notifiche (se configurate).

### Modifica password

Inserisci la password attuale e una nuova password, quindi fai clic su **Invia**. Rimani connesso sul dispositivo attuale, mentre le sessioni sugli altri dispositivi e browser terminano entro 15 minuti. Se hai dimenticato la password attuale, usa il link **Password dimenticata** nella pagina di accesso.

Questa sezione è nascosta se il server consente di accedere solo tramite un provider esterno (vedi [autenticazione OIDC](../../install_setup/oidc/)).

### Metodi di accesso collegati

Se il tuo server offre il single sign-on (vedi [autenticazione OIDC](../../install_setup/oidc/)), puoi collegare un account di un provider, come Google o il sistema di accesso della tua organizzazione, al tuo account Gramps Web. Potrai quindi accedere con quel provider e ritrovarti nel tuo account esistente, con il tuo ruolo e le tue modifiche. Questa sezione appare solo quando il single sign-on è abilitato e il server supporta il collegamento (Gramps Web API 3.24 e versioni successive).

Per collegare un account, fai clic su **Collega con** e sul nome del provider, accedi presso il provider e verrai riportato alle tue impostazioni. Se non hai effettuato l'accesso di recente, ti verrà chiesto prima di accedere nuovamente.

Un account del provider può essere collegato a un solo account Gramps Web. Se visualizzi il messaggio «Questo accesso è già collegato a un altro account», significa che è collegato altrove, ad esempio a un account creato quando hai effettuato l'accesso per la prima volta con quel provider. Un amministratore può eliminare l'altro account, dopodiché potrai collegarlo al tuo.

Per scollegare un account, fai clic su **Scollega**. Se è il tuo ultimo metodo di accesso collegato, dovrai anche inserire la password, così potrai continuare ad accedere in seguito. Se il tuo account è stato creato tramite single sign-on e non hai mai impostato una password, usa **Password dimenticata** nella pagina di accesso per impostarne prima una (il server deve poter inviare e-mail). Se il server consente di accedere solo tramite un provider, l'ultimo account collegato non può essere scollegato.

## Aspetto

Controlla le preferenze di visualizzazione salvate sul tuo dispositivo.

### Lingua

Seleziona la lingua dell'interfaccia di Gramps Web. L'impostazione della lingua viene memorizzata nell'archiviazione locale del browser e si applica solo al dispositivo attuale.

### Tema

Scegli tra:

- **Sistema** – segue la preferenza chiaro/scuro del sistema operativo (predefinito)
- **Chiaro** – usa sempre il tema chiaro
- **Scuro** – usa sempre il tema scuro

L'impostazione del tema viene memorizzata nell'archiviazione locale del browser.

### Preferenze dell'albero genealogico

#### Vista predefinita dell'albero genealogico

Imposta il tipo di grafico che si apre per impostazione predefinita quando accedi alla pagina [Albero genealogico](../tree/). Le opzioni sono Albero degli antenati, Albero dei discendenti, Grafico a clessidra, Grafico delle relazioni, Grafico a ventaglio e Durate di vita.

Questa preferenza viene memorizzata nell'archiviazione locale del browser.

## Strumenti per sviluppatori

### Token API

Copia negli appunti il token della sessione attuale. Il token può essere utilizzato per autenticarsi direttamente con l'API REST, ad esempio nell'interfaccia utente interattiva Swagger disponibile nell'istanza Gramps Web all'indirizzo `/api/swagger-ui`.

Fai clic su **Avvia Swagger** per aprire l'interfaccia utente Swagger in una nuova scheda, con la sessione già disponibile.

:::note
Il token della sessione ha una durata breve. Copialo immediatamente prima di utilizzarlo in Swagger, poiché potrebbe scadere.
:::
