---
title: Gestire gli utenti
description: Come i proprietari degli alberi genealogici visualizzano, aggiungono, modificano, eliminano ed esportano gli account utente e impostano i relativi ruoli e autorizzazioni per la chat AI in Gramps Web.
---

L'interfaccia di gestione degli utenti è accessibile tramite **Impostazioni > Gestisci utenti** (l'icona dell'utente nella barra superiore dell'app). È disponibile solo per gli utenti con il ruolo di Proprietario o Amministratore.

## Ruoli utente

Consulta [Sistema degli utenti](../../install_setup/users/) per una descrizione completa dei ruoli utente disponibili e delle relative autorizzazioni. La differenza principale tra ospiti e membri è che gli ospiti non possono vedere i [record privati](../../user-guide/privacy/), quindi scegli il ruolo insieme a ciò che contrassegni come privato.

## Visualizzare e filtrare gli utenti

Gli account che non possono ancora accedere sono elencati separatamente in **Account in attesa**: gli utenti *non confermati* non hanno confermato il proprio indirizzo e-mail, mentre gli utenti *disabilitati* stanno aspettando che tu [assegni loro un ruolo](#edit-a-user). La sezione viene mostrata solo quando sono presenti tali account e i filtri sottostanti non si applicano a essa.

**Metodi di accesso collegati** elenca i provider esterni (vedi [Autenticazione OIDC](../../install_setup/oidc/)) che un utente ha collegato. Non indica se l'utente può anche accedere con una password.

## Modificare un utente

Fai clic sull'icona di modifica (matita) in una riga qualsiasi per aprire la finestra di dialogo di modifica. Puoi modificare:

- Nome completo
- Indirizzo e-mail
- Ruolo

Questo è il modo principale per **abilitare un utente appena registrato autonomamente**: cambia il suo ruolo da *disabilitato* a un ruolo attivo qualsiasi (ad esempio Membro o Editor).

La finestra di dialogo di modifica può anche collegare l'account alla persona nell'albero che lo utilizza (Gramps Web API 3.27 o versioni successive). Se l'utente non ha scelto una [Persona principale](../../user-guide/first-login/) su un dispositivo, viene utilizzata la persona collegata. Gli utenti possono vedere il collegamento nelle proprie impostazioni, ma non possono modificarlo. In una configurazione multi-albero, è possibile collegare solo gli utenti del tuo albero.

Se il link contenuto in un'e-mail di benvenuto (vedi [sotto](#add-a-user-manually)) è scaduto, **Invia e-mail di benvenuto** nella finestra di dialogo di modifica ne invia uno nuovo.

Gli indirizzi e-mail non devono essere univoci (a partire da Gramps Web API 3.22), quindi più account possono condividere lo stesso indirizzo.

La disabilitazione di un utente o la modifica della sua password termina tutte le sue sessioni entro 15 minuti.

:::note
I proprietari non possono modificare, cambiare la password o eliminare utenti con un ruolo superiore, come l'amministratore del sito. Gli utenti con lo stesso ruolo, come due proprietari di un albero, possono gestirsi a vicenda.
:::

## Aggiungere manualmente un utente

Fai clic su **Aggiungi un nuovo utente** per creare un account senza richiedere la registrazione autonoma.

Se il server può [inviare e-mail](../../install_setup/configuration/) ed esegue Gramps Web API 3.27 o versioni successive, puoi invece lasciare la scelta della password all'utente: selezionando **Invia e-mail di benvenuto**, l'utente riceverà un'e-mail con un link per sceglierla.

## Unire due utenti

Se una persona ha due account – ad esempio, uno derivante dalla registrazione autonoma e uno dal single sign-on – un amministratore del sito può unirli con **Unisci in…** nella finestra di dialogo di modifica dell'account da rimuovere (Gramps Web API 3.26 o versioni successive). L'account viene eliminato e i relativi metodi di accesso e la cronologia delle modifiche vengono trasferiti all'account che mantieni.

## Eliminare un utente

Fai clic sull'icona di eliminazione (cestino) in una riga qualsiasi e conferma nella finestra di dialogo. Questa azione non può essere annullata.

:::note
Per evitare che un albero rimanga senza nessuno in grado di amministrarlo, non puoi ridurre il tuo ruolo al di sotto di Proprietario né eliminare il tuo account se sei l'unico Proprietario o Amministratore dell'albero. Promuovi prima un altro utente a Proprietario. Un amministratore può comunque modificare o rimuovere l'ultimo proprietario dell'albero di un altro utente, poiché può nominarne uno nuovo.
:::

## Esportare e importare gli account utente

Questi pulsanti sono utili quando [esegui la migrazione a un'altra istanza di Gramps Web](../export/).

- **Esporta** – scarica un file JSON contenente tutti gli account utente (senza password, poiché le password vengono memorizzate in forma crittografata).
- **Importa** – carica un file JSON precedentemente esportato per creare account utente in blocco. Tutti gli utenti importati dovranno impostare una nuova password tramite il link "Password dimenticata", poiché le password non possono essere trasferite.

## Link di registrazione (solo configurazione multi-albero)

In una configurazione multi-albero, il link di registrazione per i nuovi utenti si trova nella sezione **Registrazione** nella parte superiore della pagina di gestione degli utenti. Puoi copiare questo link e condividerlo con le persone che vuoi invitare a registrare un account sul tuo albero. La sezione è nascosta quando la registrazione è disabilitata per l'albero.

:::note
In una configurazione a singolo albero, nella pagina di accesso è presente un link generico "Registrati"; il link di registrazione specifico per l'albero è necessario solo nelle installazioni multi-albero.
:::

## Autorizzazioni per la chat AI

Se la chat AI è stata abilitata sul server, la sezione **Assistente** nella parte superiore della pagina ti consente di controllare quali ruoli utente possono utilizzare la funzione di chat:

- Tutti (inclusi gli ospiti)
- Membro e superiori
- Collaboratore e superiori
- Editor e superiori
- Solo proprietari e amministratori
- Nessuno (disabilita la chat per tutti gli utenti)
