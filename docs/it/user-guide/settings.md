---
title: Impostazioni utente
description: Come modificare il tuo account, la password, i metodi di accesso, la lingua, il tema e le preferenze dell'albero genealogico in Gramps Web e ottenere un token API.
---

Le **Impostazioni utente** sono accessibili tramite l'icona dell'utente nella barra dell'app in alto, quindi **Impostazioni utente**. La pagina è organizzata in sezioni comprimibili. Le modifiche hanno effetto immediato, salvo diversa indicazione.

:::note
Le modifiche nelle Impostazioni utente influiscono solo sul tuo account. Le impostazioni che influiscono su tutti gli utenti dell'albero sono gestite nelle [Impostazioni di amministrazione](../../administration/settings/).
:::

## Account

Include le informazioni del tuo profilo, le credenziali e la sicurezza dell'account.

### Informazioni utente

Mostra il tuo **nome utente** e il **ruolo utente** attuale (ad es. Ospite, Membro, Editor). Questi dati sono di sola lettura.

### Modifica e-mail

Inserisci un nuovo indirizzo e-mail e fai clic su **Invia** per aggiornare l'indirizzo associato al tuo account. L'indirizzo e-mail viene utilizzato per reimpostare la password e per le notifiche (se configurate).

### Modifica password

Inserisci la password attuale e una nuova password, quindi fai clic su **Invia**. Rimani connesso sul dispositivo attuale, mentre le sessioni sugli altri dispositivi e browser terminano entro 15 minuti. Se hai dimenticato la password attuale, usa il link **Password dimenticata** nella pagina di accesso.

Questa sezione è nascosta se il server consente di accedere solo tramite un provider esterno (vedi [autenticazione OIDC](../../install_setup/oidc/)).

### Metodi di accesso collegati

Se il tuo server offre il single sign-on (vedi [autenticazione OIDC](../../install_setup/oidc/)), puoi collegare un account di un provider, come Google o il sistema di accesso della tua organizzazione, al tuo account Gramps Web. Potrai quindi accedere con quel provider e ritrovarti nel tuo account esistente, con il tuo ruolo e le tue modifiche. Questa sezione appare solo quando il single sign-on è abilitato e il server supporta il collegamento (Gramps Web API 3.24 e versioni successive).

Per collegare un account, fai clic su **Collega con** e sul nome del provider, accedi presso il provider e tornerai alle impostazioni. Se non hai effettuato l'accesso di recente, ti verrà chiesto prima di accedere nuovamente.

Un account del provider può essere collegato a un solo account Gramps Web. Se visualizzi il messaggio «Questo accesso è già collegato a un altro account», significa che è collegato altrove, ad esempio a un account creato quando hai effettuato l'accesso per la prima volta con quel provider. Un amministratore può eliminare l'altro account, dopodiché potrai collegarlo al tuo.

Per scollegare un account, fai clic su **Scollega**. Se è il tuo ultimo metodo di accesso collegato, dovrai anche inserire la password, così potrai continuare ad accedere in seguito. Se il tuo account è stato creato tramite single sign-on e non hai mai impostato una password, usa **Password dimenticata** nella pagina di accesso per impostarne prima una (il server deve poter inviare e-mail). Se il server consente di accedere solo tramite un provider, l'ultimo account collegato non può essere scollegato.

### Token di accesso

Elenca i token che consentono ad altre applicazioni di accedere in modo limitato al tuo account, ad esempio all'[add-on Gramps Web Sync](../../administration/sync/) su ciascuno dei tuoi computer. Se perdi un dispositivo o non utilizzi più un'applicazione, fai clic su **Revoca** per interromperne l'accesso.

## Aspetto

Controlla le preferenze di visualizzazione salvate sul tuo dispositivo.

### Lingua

Seleziona la lingua dell'interfaccia di Gramps Web. L'impostazione della lingua viene memorizzata nella memoria locale del browser e si applica solo al dispositivo attuale.

### Formato della data

Scegli come visualizzare le date (Gramps Web API 3.27 o versioni successive). I formati disponibili dipendono dalla lingua, quindi cambiando la lingua il formato viene reimpostato su quello predefinito, `YYYY-MM-DD`. Alcune date, come quelle degli indirizzi, vengono sempre visualizzate nel formato predefinito.

Come la lingua, il formato della data si applica solo al dispositivo attuale.

### Tema

Scegli tra:

- **Sistema** – segue la preferenza chiaro/scuro del sistema operativo (predefinito)
- **Chiaro** – usa sempre il tema chiaro
- **Scuro** – usa sempre il tema scuro

L'impostazione del tema viene memorizzata nella memoria locale del browser.

### Preferenze dell'albero genealogico

#### Visualizzazione predefinita dell'albero genealogico

Imposta il tipo di grafico che si apre per impostazione predefinita quando accedi alla pagina [Albero genealogico](../tree/). Le opzioni sono Albero degli antenati, Albero dei discendenti, Grafico a clessidra, Grafico delle relazioni, Grafico a ventaglio e Durate della vita.

Questa preferenza viene memorizzata nella memoria locale del browser.

## Plugin

Se il proprietario del tuo albero ha installato dei [plugin](../../administration/plugins/), vengono elencati in **Impostazioni > Plugin**. Un plugin viene eseguito per te solo dopo che hai attivato **Carica**, separatamente in ciascun browser. A quel punto può vedere e modificare tutto ciò che puoi vedere e modificare tu.

## Strumenti per sviluppatori

### Token API

Copia negli appunti il token della sessione attuale. Il token può essere utilizzato per autenticarsi direttamente con l'API REST, ad esempio nell'interfaccia Swagger interattiva fornita dalla tua istanza di Gramps Web all'indirizzo `/api/swagger-ui`.

Fai clic su **Avvia Swagger** per aprire l'interfaccia Swagger in una nuova scheda, con la tua sessione già disponibile.

:::note
Il token della sessione ha una durata limitata. Copialo immediatamente prima di utilizzarlo in Swagger, poiché potrebbe scadere.
:::
