---
title: Gestire gli utenti
description: Come i proprietari degli alberi invitano, visualizzano, modificano, eliminano ed esportano gli account utente e impostano i relativi ruoli e permessi per la chat IA in Gramps Web.
---

L'interfaccia di gestione degli utenti è accessibile da **Impostazioni > Gestisci utenti** (l'icona dell'utente nella barra superiore dell'app). È disponibile solo per gli utenti con il ruolo di Proprietario o Amministratore.

## Ruoli degli utenti

Consulta [Sistema degli utenti](../../install_setup/users/) per una descrizione completa dei ruoli utente disponibili e dei relativi permessi. La differenza principale tra ospiti e membri è che gli ospiti non possono vedere i [record privati](../../user-guide/privacy/); scegli quindi il ruolo tenendo conto anche di ciò che contrassegni come privato.

## Visualizzare e filtrare gli utenti

Gli account che non possono ancora accedere sono elencati separatamente in **Account in sospeso**: gli utenti *non confermati* non hanno confermato il proprio indirizzo e-mail, mentre gli utenti *disabilitati* attendono che tu [assegni loro un ruolo](#edit-a-user). La sezione viene mostrata solo quando sono presenti account di questo tipo e i filtri sottostanti non si applicano a essa.

**Metodi di accesso collegati** elenca i provider esterni (vedi [Autenticazione OIDC](../../install_setup/oidc/)) che un utente ha collegato. Non indica se l'utente può anche accedere con una password.

## Invitare gli utenti

Per invitare qualcuno, fai clic su **Aggiungi un nuovo utente**, scegli il suo ruolo e lascia selezionata l'opzione **Invia e-mail di benvenuto**. La persona riceverà un'e-mail con un link per scegliere la password e potrà quindi accedere subito. L'e-mail sarà nella lingua in cui utilizzi Gramps Web.

Se la persona fa parte del tuo albero, selezionala nella stessa finestra di dialogo (Gramps Web API 3.27 o versione successiva). Diventerà automaticamente la [Persona principale](../../user-guide/first-login/) dell'utente, quindi le relazioni e i grafici saranno relativi a quella persona fin dal primo accesso. L'utente potrà comunque scegliere una Persona principale diversa su ogni dispositivo.

Il link nell'e-mail può essere utilizzato una sola volta e scade dopo sette giorni, a meno che il server non sia [configurato](../../install_setup/configuration/#optional-settings) diversamente. Per inviarne uno nuovo, scegli **Invia e-mail di benvenuto** nel menu ⋮ della riga dell'utente.

Se quando aggiungi un utente non vedi **Invia e-mail di benvenuto**, ci sono due possibili motivi:

- Il server non è configurato per [inviare e-mail](../../install_setup/configuration/) oppure esegue una versione di Gramps Web API precedente alla 3.27. In entrambi i casi, inserisci tu stesso una password per il nuovo utente e comunicagliela.
- Il server consente solo il [single sign-on](../../install_setup/oidc/), quindi non è possibile scegliere una password.

### Consentire alle persone di registrarsi autonomamente

Le persone possono anche [registrarsi](../../user-guide/registration/) autonomamente, ma potranno accedere solo dopo che avrai [assegnato loro un ruolo](#edit-a-user). Non riceveranno alcuna notifica quando lo farai.

In una configurazione con più alberi, dovranno utilizzare il link nella sezione **Registrazione** nella parte superiore della pagina, che è nascosta quando la registrazione è disabilitata per l'albero. In una configurazione con un solo albero, la pagina di accesso contiene un link per la registrazione, a meno che l'amministratore del server non l'abbia disabilitata.

## Modificare un utente

Fai clic sull'icona di modifica (matita) in una riga qualsiasi per aprire la finestra di dialogo di modifica. Puoi modificare:

- Nome completo
- Indirizzo e-mail
- Ruolo

Questo è il metodo principale per **abilitare un utente appena registrato autonomamente**: cambia il suo ruolo da *disabilitato* a un ruolo attivo qualsiasi (ad esempio Membro o Editor).

Puoi anche scegliere quale persona dell'albero corrisponde all'utente o modificarla (Gramps Web API 3.27 o versione successiva). Quella persona sarà la sua [Persona principale](../../user-guide/first-login/) finché non ne sceglierà un'altra. Gli utenti possono vedere questa persona nelle proprie impostazioni, ma non possono modificarla. In una configurazione con più alberi, puoi farlo solo per gli utenti del tuo albero.

Gli indirizzi e-mail non devono essere univoci (a partire da Gramps Web API 3.22), quindi più account possono condividere lo stesso indirizzo.

La disabilitazione di un utente o la modifica della sua password termina tutte le sue sessioni entro 15 minuti.

:::note
I proprietari non possono modificare, cambiare la password o eliminare utenti con un ruolo superiore, come l'amministratore del sito. Gli utenti con lo stesso ruolo, come due proprietari di un albero, possono gestirsi a vicenda.
:::

## Unire due utenti

Se una persona ha due account – ad esempio, uno ottenuto tramite registrazione autonoma e uno tramite single sign-on – un amministratore del sito può unirli selezionando **Unisci in…** nel menu ⋮ dell'account da rimuovere (Gramps Web API 3.26 o versione successiva). L'account viene eliminato e i relativi metodi di accesso e la cronologia delle modifiche vengono trasferiti all'account che mantieni.

## Eliminare un utente

Scegli **Elimina utente** nel menu ⋮ della riga dell'utente e conferma nella finestra di dialogo. Questa azione non può essere annullata.

:::note
Per evitare che un albero rimanga senza nessuno in grado di amministrarlo, non puoi ridurre il tuo ruolo al di sotto di Proprietario né eliminare il tuo account se sei l'unico Proprietario o Amministratore dell'albero. Promuovi prima un altro utente a Proprietario. Un amministratore può comunque modificare o rimuovere l'ultimo proprietario dell'albero di un altro utente, poiché può nominarne uno nuovo.
:::

## Esportare e importare gli account utente

Questi pulsanti sono utili quando [esegui la migrazione a un'altra istanza di Gramps Web](../export/).

- **Esporta** – scarica un file JSON contenente tutti gli account utente (senza password, poiché le password sono memorizzate in forma crittografata).
- **Importa** – carica un file JSON esportato in precedenza per creare account utente in blocco. Tutti gli utenti importati dovranno impostare una nuova password tramite il link "Password dimenticata", poiché le password non possono essere trasferite.

## Permessi per la chat IA

Se la chat IA è stata abilitata sul server, la sezione **Assistente** nella parte superiore della pagina ti consente di controllare quali ruoli utente possono utilizzare la funzione di chat:

- Tutti (inclusi gli ospiti)
- Membro e superiori
- Collaboratore e superiori
- Editor e superiori
- Solo proprietari e amministratori
- Nessuno (disabilita la chat per tutti gli utenti)
