---
title: Gestire gli utenti
description: Come i proprietari degli alberi visualizzano, aggiungono, modificano, eliminano ed esportano gli account utente e impostano i relativi ruoli e autorizzazioni per la chat IA in Gramps Web.
---

L'interfaccia di gestione degli utenti è accessibile da **Impostazioni > Gestisci utenti** (l'icona utente nella barra superiore dell'app). È disponibile solo per gli utenti con il ruolo di Proprietario o Amministratore.

## Ruoli utente

Consulta [Sistema degli utenti](../../install_setup/users/) per una descrizione completa dei ruoli utente disponibili e delle relative autorizzazioni. La differenza principale tra ospiti e membri è che gli ospiti non possono vedere i [record privati](../../user-guide/privacy/), quindi scegli il ruolo tenendo conto anche di ciò che contrassegni come privato.

## Visualizzare e filtrare gli utenti

La pagina di gestione degli utenti mostra una tabella con tutti gli account utente registrati e le seguenti colonne:

- **Nome utente** – il nome utilizzato per accedere
- **Nome completo** – il nome visualizzato
- **E-mail** – l'indirizzo e-mail dell'utente
- **Ruolo** – il ruolo assegnato (Ospite, Membro, Collaboratore, Redattore, Proprietario o Amministratore)
- **Origine account** – "Password" (account locale) oppure il nome di un provider di identità esterno (ad es. quando si utilizza OIDC)

Utilizza il campo di ricerca e il menu a discesa dei ruoli nella parte superiore della tabella per filtrare l'elenco. Fai clic sul pulsante per cancellare i filtri e reimpostare tutti i filtri.

## Modificare un utente

Fai clic sull'icona di modifica (matita) su una riga qualsiasi per aprire la finestra di modifica. Puoi modificare:

- Nome completo
- Indirizzo e-mail
- Ruolo

Questo è il modo principale per **abilitare un utente appena registrato autonomamente**: modifica il suo ruolo da *disabilitato* a qualsiasi ruolo attivo (ad es. Membro o Redattore).

Gli indirizzi e-mail non devono essere univoci (a partire da Gramps Web API 3.22), quindi più account possono condividere lo stesso indirizzo.

La disabilitazione di un utente o la modifica della sua password termina tutte le sue sessioni entro 15 minuti.

:::note
I proprietari non possono modificare, cambiare la password o eliminare utenti con un ruolo superiore, come l'amministratore del sito. Gli utenti con lo stesso ruolo, ad esempio due proprietari di un albero, possono gestirsi a vicenda.
:::

## Aggiungere manualmente un utente

Fai clic sull'icona **aggiungi utente** (persona-aggiungi) sopra la tabella per creare direttamente un nuovo account utente senza richiedere la registrazione autonoma. Inserisci nome utente, nome completo, indirizzo e-mail, password e ruolo nella finestra di dialogo, quindi fai clic su **Salva**.

## Eliminare un utente

Fai clic sull'icona di eliminazione (cestino) su una riga qualsiasi e conferma nella finestra di dialogo. Questa azione non può essere annullata.

:::note
Per evitare che un albero rimanga senza nessuno in grado di amministrarlo, non puoi ridurre il tuo ruolo al di sotto di Proprietario né eliminare il tuo account se sei l'unico Proprietario o Amministratore dell'albero. Promuovi prima un altro utente a Proprietario. Un amministratore può comunque modificare o rimuovere l'ultimo proprietario dell'albero di un altro utente, poiché può nominarne uno nuovo.
:::

## Esportare e importare gli account utente

Questi pulsanti sono utili quando [esegui la migrazione a un'altra istanza di Gramps Web](../export/).

- **Esporta dettagli utente** (icona di download) – scarica un file JSON contenente tutti gli account utente (senza le password, poiché le password sono memorizzate in forma crittografata).
- **Importa account utente** (icona gruppo-aggiungi) – carica un file JSON esportato in precedenza per creare account utente in blocco. Tutti gli utenti importati dovranno impostare una nuova password tramite il link "Password dimenticata", poiché le password non possono essere trasferite.

## Link di registrazione (solo configurazione multi-albero)

In una configurazione multi-albero, il link di registrazione per i nuovi utenti viene mostrato nella parte superiore della pagina di gestione degli utenti. Puoi copiare questo link e condividerlo con le persone che vuoi invitare a registrare un account nel tuo albero.

:::note
In una configurazione a singolo albero è presente un link generico "Registrati" nella pagina di accesso; il link di registrazione specifico per l'albero è necessario solo nelle installazioni multi-albero.
:::

## Autorizzazioni per la chat IA

Se la chat IA è stata abilitata sul server, un menu a discesa nella parte superiore della pagina ti consente di controllare quali ruoli utente possono utilizzare la funzione di chat:

- Tutti (compresi gli ospiti)
- Membro e superiori
- Collaboratore e superiori
- Redattore e superiori
- Solo proprietari e amministratori
- Nessuno (disabilita la chat per tutti gli utenti)
