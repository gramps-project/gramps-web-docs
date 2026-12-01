---
title: Backup e ripristino
description: Come i proprietari degli alberi genealogici creano, scaricano e ripristinano i backup di un albero genealogico, comprese le impostazioni e gli utenti, in Gramps Web.
---

I proprietari degli alberi genealogici possono creare, scaricare e ripristinare i backup dell'albero nella sezione **Backup** delle [impostazioni di amministrazione](../settings/).

Un backup contiene i dati dell'albero genealogico, inclusi i record privati, le impostazioni dell'albero e gli utenti dell'albero. I file multimediali non sono inclusi; consulta [Eseguire il backup dei file multimediali](../export/#back-up-your-media-files).

## Backup memorizzati

Se l'amministratore del server ha impostato una directory per i backup (`BACKUP_DIR`, vedi [Configurazione del server](../../install_setup/configuration/)), i backup possono essere memorizzati sul server. Altrimenti, la sezione mostra un avviso che indica che la memorizzazione dei backup non è configurata e che è disponibile solo il ripristino da un file caricato.

Fai clic su **Crea backup...** per creare un backup. Il backup viene creato come attività in background e quindi appare nell'elenco dei backup memorizzati, con la relativa data, il numero di persone e le dimensioni. Il server conserva solo i backup più recenti (cinque per impostazione predefinita) ed elimina automaticamente quelli meno recenti. Anche il numero di backup che è possibile creare al giorno è limitato.

Per ogni backup memorizzato puoi:

- **Scaricarlo** come file `.tar`, ad esempio per conservarne una copia altrove.
- **Ripristinarlo**, come descritto di seguito.
- **Eliminarlo**, dopo aver confermato.

Un backup creato con una versione di Gramps Web più recente di quella in esecuzione sul server viene contrassegnato con un'icona di avviso e non può essere ripristinato.

## Ripristinare da un backup

Ripristina l'albero da un backup memorizzato o da un file caricato. Per ripristinare un backup memorizzato, fai clic sul pulsante di ripristino accanto al backup. Per ripristinare da un file, seleziona un backup di Gramps Web (`.tar`) o un file XML di Gramps (`.gramps`) e fai clic su **Ripristina**.

:::danger
Il ripristino dei dati sostituisce i dati esistenti, non li unisce. Qualsiasi oggetto esistente non presente nel backup viene eliminato.
:::

Per un backup di Gramps Web, una finestra di dialogo mostra quando è stato creato il backup, per quale albero e con quale versione, e ti consente di scegliere quali parti ripristinare:

- **Dati** – gli oggetti dell'albero genealogico
- **Impostazioni dell'albero** – le impostazioni della pagina Amministrazione, come i colori del tema, il titolo dell'app e la nota della home page
- **Utenti** – gli utenti dell'albero

Fai clic su **Anteprima** per vedere quali modifiche verrebbero apportate dal ripristino. Un file XML di Gramps contiene solo dati, quindi per questo tipo di file l'anteprima viene avviata immediatamente. Ti verrà chiesto di autenticarti nuovamente se la tua sessione non è abbastanza recente. L'anteprima viene eseguita come attività in background e, una volta completata, apre una finestra di dialogo che riepiloga le modifiche per tipo di oggetto (persone, famiglie, eventi, luoghi, citazioni, fonti, archivi, oggetti multimediali, note, etichette) e per le impostazioni dell'albero e gli utenti, se selezionati:

- **Aggiungi** – oggetti presenti nel backup ma mancanti nell'albero attuale
- **Aggiorna** – oggetti presenti in entrambi, ma diversi
- **Elimina** – oggetti presenti nell'albero attuale ma assenti nel backup
- **Invariato** – oggetti identici in entrambi

Se alcuni oggetti verrebbero eliminati, la finestra di dialogo mostra un avviso con il relativo numero. Esamina il riepilogo, quindi fai clic su **Ripristina** per applicare le modifiche oppure su **Annulla** per interrompere l'operazione.

Dopo il ripristino, vengono elencati gli utenti aggiunti dal backup. A questi utenti viene assegnata una password casuale, quindi devono reimpostare la password prima di poter accedere. Gli utenti già esistenti sul server non vengono mai modificati. Vengono inoltre elencati gli oggetti multimediali i cui file non sono presenti sul server; caricali tramite [Importa file multimediali](../import-media/).

:::note
Il ripristino dei dati ripristina solo i dati degli oggetti e i riferimenti ai file multimediali. I file multimediali binari e i metadati dell'albero (persona predefinita, segnalibri, gruppi di nomi) non vengono modificati.
:::

:::tip
Usa questa funzione per riportare un albero a un backup noto e funzionante, ad esempio dopo un'importazione errata o una modifica di massa indesiderata.
:::

## XML di Gramps come backup

Se la memorizzazione dei backup non è disponibile o vuoi semplicemente conservare una copia dei dati dell'albero genealogico, [esporta](../export/) l'albero come XML di Gramps. Anche questo tipo di file può essere ripristinato tramite [Ripristinare da un backup](#restore-from-backup).

Tieni presente che se il tuo utente di Gramps Web non dispone dell'autorizzazione per visualizzare i record privati, l'esportazione non sarà un backup completo, poiché non conterrà alcun record privato.
