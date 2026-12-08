---
title: Esportare i dati
description: Come esportare un albero genealogico da Gramps Web nei formati Gramps XML, GEDCOM o altri, e scaricare tutti i file multimediali.
---

La pagina Esporta ti consente di scaricare i dati dell'albero genealogico in vari formati, nonché un archivio di tutti i file multimediali.

## Esportare l'albero genealogico come Gramps XML

Per ottenere una copia dei dati dell'albero genealogico, apri la pagina Esporta in Gramps Web e seleziona il formato Gramps XML. Fai clic su **Genera** per creare il file e su **Scarica** quando è pronto. Per un albero di grandi dimensioni, la generazione del file può richiedere del tempo; nel frattempo puoi lasciare la pagina e scaricare il file in un secondo momento dalla relativa voce nelle [notifiche](../../user-guide/notifications/).

Tieni presente che, se il tuo utente Gramps Web non dispone dell'autorizzazione per visualizzare i record privati, l'esportazione non conterrà alcun record privato.

## Eseguire il backup dell'albero genealogico

Per eseguire backup completi dell'albero, comprese le relative impostazioni e gli utenti, consulta [Eseguire il backup e il ripristino](../backups/). Un'esportazione Gramps XML può essere utilizzata come backup dei soli dati dell'albero genealogico e può essere ripristinata tramite [Ripristina dal backup](../backups/#restore-from-backup).

## Condividere l'albero genealogico con utenti di altri programmi genealogici

Quando la condivisione dei dati genealogici come Gramps XML non è possibile, puoi anche esportare un file GEDCOM. Tieni presente che questo formato non è adatto come backup del tuo albero Gramps Web.

Scegli **GEDCOM 7** se l'altro programma può importarlo, altrimenti scegli **GEDCOM** (versione 5.5.1), supportato da quasi tutti i programmi genealogici. Dopo un'esportazione GEDCOM 7, la pagina elenca i dati che non è stato possibile scrivere nel file.

Il file GEDCOM fa riferimento ai tuoi file multimediali, ma non li contiene. Per trasferire anche questi, crea inoltre un [archivio multimediale](#back-up-your-media-files).

## Eseguire il backup dei file multimediali

Per eseguire il backup dei file multimediali, puoi creare e scaricare un archivio ZIP di tutti i file multimediali dalla pagina Esporta.

Tieni presente che, soprattutto per gli alberi di grandi dimensioni, questa operazione può essere onerosa per il server e dovrebbe essere eseguita solo se assolutamente necessaria. Per questo motivo, il numero di archivi multimediali che è possibile creare è limitato (per impostazione predefinita, a uno all'ora). Se raggiungi il limite, il messaggio di errore lo indica.

Un'opzione migliore per eseguire regolarmente il backup dei file multimediali consiste nell'utilizzare l'[addon Gramps Web Sync](../sync/) (che non è a sua volta una soluzione di backup) e creare backup incrementali sul tuo computer locale.

In entrambi i casi, se il tuo utente Gramps Web non dispone dell'autorizzazione per visualizzare i record privati, l'esportazione non conterrà file relativi a oggetti multimediali privati.

## Passare a un'altra istanza di Gramps Web

Gramps Web non ti vincola a un provider specifico e puoi sempre passare a un'altra istanza di Gramps Web senza perdere alcun dato e senza avere accesso diretto a nessuno dei due server.

Per completare una migrazione completa, segui questi passaggi (supponendo che tu disponga delle autorizzazioni del proprietario dell'albero):

1. Vai alla pagina Esporta ed esporta il tuo albero come file Gramps XML (`.gramps`). Se utilizzi l'[addon Sync](../sync/), puoi anche generare l'esportazione in Gramps desktop.
2. Nella pagina Esporta, genera e scarica un archivio multimediale. Se utilizzi l'[addon Sync](../sync/), puoi anche semplicemente creare uno ZIP della cartella multimediale locale di Gramps.
3. Vai a Impostazioni > Amministrazione > Gestisci utenti e fai clic sul pulsante "Esporta dettagli utente". Verrà scaricato un file JSON.
4. Nella nuova istanza di Gramps Web, apri la [pagina Importa](../import/). Importa il file `.gramps` esportato al passaggio 1.
5. Nella pagina Importa della nuova istanza di Gramps Web, carica l'archivio multimediale (ZIP) nella sezione [Importa file multimediali](../import-media/).
6. Vai a Impostazioni > Amministrazione > Gestisci utenti della nuova istanza di Gramps Web. Fai clic sul pulsante "Importa account utente" e carica il file JSON scaricato al passaggio 3.

Tieni presente che, sebbene i tuoi account utente vengano migrati, tutti i tuoi utenti dovranno impostare nuove password utilizzando il link "password dimenticata", poiché le password sono memorizzate in forma crittografata e non possono essere esportate.
