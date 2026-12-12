---
title: Gestire gli utenti
description: Come i proprietari degli alberi genealogici visualizzano, aggiungono, modificano, eliminano ed esportano gli account utente e impostano i relativi ruoli e permessi per la chat IA in Gramps Web.
---

L'interfaccia di gestione degli utenti è accessibile da **Impostazioni > Gestisci utenti** (l'icona dell'utente nella barra superiore dell'app). È disponibile solo per gli utenti con il ruolo di Proprietario o Amministratore.

## Ruoli utente

Consulta [Sistema degli utenti](../../install_setup/users/) per una descrizione completa dei ruoli utente disponibili e dei relativi permessi. La differenza principale tra gli ospiti e i membri è che gli ospiti non possono vedere i [record privati](../../user-guide/privacy/); scegli quindi il ruolo in base anche a ciò che contrassegni come privato.

## Visualizzare e filtrare gli utenti

La pagina di gestione degli utenti mostra una tabella con tutti gli account utente registrati e le seguenti colonne:

- **Nome utente** – il nome utilizzato per accedere
- **Nome completo** – il nome visualizzato
- **E-mail** – l'indirizzo e-mail dell'utente
- **Ruolo** – il ruolo assegnato (Ospite, Membro, Collaboratore, Editor, Proprietario o Amministratore)
- **Origine account** – "Password" (account locale) oppure il nome di un provider di identità esterno (ad es. quando si usa OIDC)

Usa il campo di ricerca e il menu a discesa dei ruoli nella parte superiore della tabella per filtrare l'elenco. Fai clic sul pulsante per cancellare i filtri per reimpostare tutti i filtri.

## Modificare un utente

Fai clic sull'icona di modifica (matita) in una riga qualsiasi per aprire la finestra di dialogo di modifica. Puoi modificare:

- Nome completo
- Indirizzo e-mail
- Ruolo

Questo è il modo principale per **abilitare un utente appena registrato autonomamente**: modifica il suo ruolo da *disabilitato* a un ruolo attivo qualsiasi (ad es. Membro o Editor).

La finestra di dialogo di modifica consente anche di collegare l'account alla persona dell'albero genealogico che lo utilizza (Gramps Web API 3.27 o versioni successive). Se l'utente non ha scelto una [Persona principale](../../user-guide/first-login/) su un dispositivo, viene utilizzata la persona collegata. Gli utenti possono visualizzare il collegamento nelle proprie impostazioni, ma non possono modificarlo. In una configurazione con più alberi genealogici, è possibile collegare solo gli utenti del tuo albero.

Se il collegamento contenuto in un'e-mail di benvenuto (vedi [sotto](#add-a-user-manually)) è scaduto, **Invia e-mail di benvenuto** nella finestra di dialogo di modifica ne invia uno nuovo.

Gli indirizzi e-mail non devono essere univoci (a partire da Gramps Web API 3.22), quindi più account possono condividere lo stesso indirizzo.

La disabilitazione di un utente o la modifica della sua password termina tutte le sue sessioni entro 15 minuti.

:::note
I proprietari non possono modificare, cambiare la password o eliminare utenti con un ruolo superiore, come l'amministratore del sito. Gli utenti con lo stesso ruolo, come due proprietari di un albero genealogico, possono gestirsi a vicenda.
:::

## Aggiungere manualmente un utente

Fai clic sull'icona **aggiungi utente** (persona con simbolo di aggiunta) sopra la tabella per creare direttamente un nuovo account utente senza richiedere la registrazione autonoma. Inserisci nome utente, nome completo, indirizzo e-mail, password e ruolo nella finestra di dialogo, quindi fai clic su **Salva**.

Se il server può [inviare e-mail](../../install_setup/configuration/) ed esegue Gramps Web API 3.27 o versioni successive, puoi invece lasciare che sia l'utente a impostare la password: se selezioni **Invia e-mail di benvenuto**, l'utente riceverà un'e-mail con un collegamento per sceglierla.

## Unire due utenti

Se una persona dispone di due account – ad esempio, uno creato tramite registrazione autonoma e uno tramite accesso Single Sign-On – un amministratore del sito può unirli con **Unisci in…** nella finestra di dialogo di modifica dell'account da rimuovere (Gramps Web API 3.26 o versioni successive). L'account viene eliminato e i relativi metodi di accesso e la cronologia delle modifiche vengono trasferiti all'account che mantieni.

## Eliminare un utente

Fai clic sull'icona di eliminazione (cestino) in una riga qualsiasi e conferma nella finestra di dialogo. Questa azione non può essere annullata.

:::note
Per evitare che un albero genealogico rimanga senza nessuno in grado di amministrarlo, non puoi ridurre il tuo ruolo al di sotto di Proprietario né eliminare il tuo account se sei l'unico Proprietario o Amministratore dell'albero. Promuovi prima un altro utente al ruolo di Proprietario. Un amministratore può comunque modificare o rimuovere l'ultimo proprietario dell'albero di un altro utente, poiché può nominarne uno nuovo.
:::

## Esportare e importare gli account utente

Questi pulsanti sono utili quando [esegui la migrazione a un'altra istanza di Gramps Web](../export/).

- **Esporta dettagli utente** (icona di download) – scarica un file JSON contenente tutti gli account utente (senza password, poiché le password sono memorizzate in forma crittografata).
- **Importa account utente** (icona gruppo con simbolo di aggiunta) – carica un file JSON precedentemente esportato per creare account utente in blocco. Tutti gli utenti importati dovranno impostare una nuova password tramite il collegamento "Password dimenticata", poiché le password non possono essere trasferite.

## Collegamento di registrazione (solo configurazione con più alberi genealogici)

In una configurazione con più alberi genealogici, il collegamento di registrazione per i nuovi utenti viene mostrato nella parte superiore della pagina di gestione degli utenti. Puoi copiare questo collegamento e condividerlo con le persone che vuoi invitare a registrare un account nel tuo albero.

:::note
In una configurazione con un solo albero genealogico, nella pagina di accesso è presente un collegamento generico "Registrati"; il collegamento di registrazione specifico per l'albero è necessario solo nelle installazioni con più alberi genealogici.
:::

## Permessi per la chat IA

Se la chat IA è stata abilitata sul server, un menu a discesa nella parte superiore della pagina ti consente di controllare quali ruoli utente possono utilizzare la funzionalità di chat:

- Tutti (inclusi gli ospiti)
- Membro e superiori
- Collaboratore e superiori
- Editor e superiori
- Solo proprietari e amministratori
- Nessuno (disabilita la chat per tutti gli utenti)
