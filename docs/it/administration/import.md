---
title: Importare dati
description: Come importare un albero genealogico in Gramps Web da GEDCOM, Gramps XML o altri programmi genealogici e come risolvere i problemi comuni di importazione.
---

Puoi portare un albero genealogico esistente in Gramps Web caricando un file esportato da un altro programma genealogico, da un servizio online o da Gramps Desktop.

L'importazione ha una pagina dedicata, disponibile per i proprietari degli alberi e gli amministratori. Aprila con **Importa albero genealogico** nella sezione **Dati** delle [Impostazioni di amministrazione](../settings/) (icona dell'utente nella barra superiore dell'app ▸ Amministrazione). Quando l'albero è ancora vuoto, porta alla stessa pagina anche il pulsante **Importa albero genealogico** della scheda "Per iniziare" nella home page, nell'albero genealogico e negli elenchi.

## Quale file utilizzare

| Provenienza | Esporta l'albero come | Estensione del file |
|---|---|---|
| Un altro programma genealogico o servizio online | GEDCOM | `.ged` |
| Gramps Desktop | Gramps XML | `.gramps` |
| GeneWeb | GeneWeb | `.gw` |
| Pro-Gen | Pro-Gen | `.def` |
| Un foglio di calcolo | Gramps CSV | `.csv` |
| Una rubrica | vCard | `.vcf` |

GEDCOM è il formato di scambio comune che quasi tutti i programmi genealogici e i servizi online possono esportare. Cerca un'opzione "Esporta" o "Scarica" nel programma o nel sito web e scegli GEDCOM se ti vengono offerti diversi formati. La pagina del Gramps Wiki [Importare da un altro programma genealogico](https://www.gramps-project.org/wiki/index.php/Import_from_another_genealogy_program) contiene note su programmi specifici.

Se utilizzi Gramps Desktop, scegli Gramps XML (`.gramps`) invece di GEDCOM. Contiene tutti i dati di Gramps senza perdite e gli alberi online e offline mantengono gli stessi identificativi, quindi possono essere [sincronizzati](../sync/). Vedi [Provenienza da Gramps Desktop](#provenienza-da-gramps-desktop) di seguito.

## Importare un file di albero genealogico

1. Apri la pagina Importa come descritto sopra.
2. In "Importa albero genealogico", scegli il file e fai clic su **Importa**. Viene mostrato l'avanzamento del caricamento.
3. Il file viene prima letto e una finestra di dialogo "Conferma importazione" mostra quanti oggetti contiene (persone, famiglie, eventi, luoghi e così via) e il [rapporto](#il-rapporto-di-importazione) dell'importatore, se disponibile. Non è ancora stato aggiunto nulla al tuo albero. Verifica che i conteggi sembrino plausibili, quindi fai clic su **Importa** per procedere oppure su **Annulla** per interrompere senza modificare nulla. Se il tuo albero contiene già delle persone, la finestra di dialogo avverte che importare nuovamente gli stessi dati crea dei duplicati.
4. L'importazione viene eseguita in background e viene mostrato un indicatore di avanzamento. Una volta importati i dati, l'indice di ricerca viene aggiornato, operazione che può richiedere del tempo per un albero di grandi dimensioni. Se l'importazione non riesce, viene mostrato il motivo.
5. Se l'albero non ha ancora una persona principale, ti viene offerto di sceglierne una.

Al termine dell'importazione, controlla il risultato: confronta il numero di persone nel pannello **Statistiche** della home page con il numero del vecchio programma e apri una famiglia che conosci bene per verificare che genitori, figli, date e luoghi siano stati trasferiti come previsto. Se il file fa riferimento a foto o ad altri file multimediali, aggiungili successivamente, nella sezione [Importare file multimediali](../import-media/) della stessa pagina.

:::caution
Un'importazione normale è puramente cumulativa: crea sempre nuovi oggetti e non aggiorna né elimina mai quelli esistenti, nemmeno per oggetti che esistono già nel tuo albero con lo stesso ID Gramps o handle. Importare lo stesso file due volte – o importare un file che si sovrappone ai dati già presenti nell'albero – duplica ogni oggetto corrispondente invece di unirlo o ignorarlo.

Se devi apportare modifiche fatte altrove a un albero già importato, usa [Ripristina da backup](../backups/#restore-from-backup), che sostituisce l'albero per farlo corrispondere al file caricato invece di aggiungervi dati. Sono necessari un file Gramps XML o un backup di Gramps Web.
:::

## Il rapporto di importazione

Gli importatori segnalano ciò che non sono riusciti a importare completamente, ad esempio righe GEDCOM non comprese, riferimenti a record mancanti nel file o un formato di file obsoleto. Il rapporto viene mostrato in **Rapporto**, sia nella finestra di dialogo di conferma sia dopo l'importazione. Leggilo prima di confermare: spesso spiega problemi che altrimenti noteresti solo in seguito nell'albero.

Non tutti i messaggi indicano un problema: molti file GEDCOM contengono dati specifici del programma che vengono segnalati ma conservati; vedi [Dati specifici del programma](#dati-specifici-del-programma). Usa i pulsanti accanto al rapporto per copiarlo o scaricarlo come file di testo, ad esempio per chiedere aiuto nel [forum](../../help/help/).

## Quote di utilizzo

L'amministratore del server può impostare dei limiti per il tuo albero (vedi [Configurazione del server](../../install_setup/configuration/)). Nella parte superiore della sezione **Dati** viene mostrato l'utilizzo attuale rispetto a questi limiti:

- **Persone** – il numero di oggetti persona nell'albero rispetto al massimo configurato (∞ se illimitato)
- **Spazio di archiviazione multimediale** – dimensione totale dei file multimediali caricati rispetto alla quota di archiviazione configurata (∞ se illimitata)

Un'importazione che supererebbe il limite del numero di persone viene rifiutata nel suo insieme.

## File GEDCOM

È possibile importare file GEDCOM 5.5.1 e GEDCOM 7. Ci sono alcuni aspetti da tenere presenti.

### Codifica dei caratteri

Un file GEDCOM 5.5.1 dichiara la propria codifica dei caratteri nell'intestazione. Sono supportate le codifiche UTF-8, UTF-16, ANSEL e Windows (ANSI). Se dopo l'importazione i nomi con accenti o altri caratteri speciali appaiono alterati (ad esempio `MÃ¼ller` invece di `Müller`), probabilmente il file è stato esportato con una codifica diversa da quella dichiarata. Esporta nuovamente il file dal vecchio programma, scegliendo UTF-8 se offre questa possibilità, e [ricomincia da capo](#ricominciare-da-capo).

I file GEDCOM 7 devono essere sempre codificati come UTF-8; i file con altre codifiche vengono rifiutati con l'errore "File GEDCOM non valido".

### Dati specifici del programma

Molti programmi aggiungono a GEDCOM le proprie estensioni, che gli altri programmi non comprendono. Gramps non elimina silenziosamente questi dati: le righe che non riesce a interpretare vengono raccolte in una nota di tipo "Importazione GEDCOM", allegata alla persona, alla famiglia o all'altro oggetto a cui appartengono. Esamina queste note per verificare se qualcosa di importante non è stato trasferito.

### File multimediali

Un file GEDCOM contiene riferimenti a file multimediali (come foto o documenti scansionati), ma non i file stessi. Dopo l'importazione, gli oggetti multimediali esistono nel tuo albero, ma i relativi file mancano, come indicato in [Stato dei file multimediali](../import-media/#media-file-status). Per aggiungere i file, vedi [Importare file multimediali](../import-media/).

## Provenienza da Gramps Desktop

Se utilizzi Gramps Desktop, ci sono due passaggi per preparare il database e assicurarti che tutto funzioni correttamente in seguito.

1. Controlla e ripara il database
    - Facoltativo: crea un backup del database esportandolo in Gramps XML
    - Esegui lo [strumento Controlla e ripara il database](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database). Questo risolve alcune incoerenze interne che potrebbero causare problemi in Gramps Web.
2. Converti i percorsi dei file multimediali in relativi
    - Usa il Gestore multimediale di Gramps per [convertire tutti i percorsi dei file multimediali da assoluti a relativi](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Convert_paths_from_relative_to_absolute). Nota che, anche con percorsi relativi, i file multimediali al di fuori della directory multimediale di Gramps non funzioneranno correttamente durante la sincronizzazione con Gramps Web.

Quindi esporta l'albero in Gramps XML (`.gramps`), importalo come descritto sopra e [carica i file multimediali](../import-media/). Per continuare a lavorare sullo stesso albero dal computer e dal web, usa il [componente aggiuntivo Gramps Web Sync](../sync/).

### Perché non è supportato il pacchetto Gramps XML?

Sebbene Gramps XML (`.gramps`) sia il formato preferito per importare i dati, il *pacchetto* Gramps XML (`.gpkg`) non è supportato da Gramps Web. Questo perché le routine di importazione ed esportazione dei file multimediali non sono adatte all'uso su un server web.

## Problemi comuni

**"Formato non supportato".** È possibile importare solo le estensioni di file elencate [sopra](#quale-file-utilizzare). Se il programma o il servizio online ti ha fornito un archivio ZIP, estrailo e carica il file `.ged` contenuto al suo interno.

**Tutto appare due volte.** Lo stesso file è stato importato due volte. Poiché le importazioni non eseguono mai un'unione, [ricomincia da capo](#ricominciare-da-capo).

**Caratteri speciali alterati.** Vedi [Codifica dei caratteri](#codifica-dei-caratteri).

**Le foto mancano.** Vedi [Importare file multimediali](../import-media/).

### Ricominciare da capo

Se un'importazione non è andata a buon fine o vuoi correggere qualcosa nel vecchio programma e importare nuovamente i dati, svuota prima l'albero usando [Elimina tutti gli oggetti](#eliminare-tutti-gli-oggetti), quindi importa il file corretto. Nota che questa operazione elimina anche tutte le modifiche che hai apportato in Gramps Web dopo l'importazione.

### Eliminare tutti gli oggetti

:::danger
L'eliminazione degli oggetti è **irreversibile**. Crea un [backup](../backups/) prima di procedere.
:::

**Elimina tutti gli oggetti** si trova nella sezione **Zona pericolosa** delle [Impostazioni di amministrazione](../settings/). Facendo clic su **Elimina** si apre una finestra di dialogo in cui puoi scegliere di eliminare:

- **Tutti gli oggetti** – cancella completamente l'albero
- **Tipi di oggetto specifici** – ad esempio, solo gli eventi o solo gli oggetti multimediali

Per confermare l'azione, ti verrà chiesto di autenticarti nuovamente (effettuare di nuovo l'accesso). L'eliminazione viene eseguita come attività in background e viene mostrato un indicatore di avanzamento.

:::caution
L'eliminazione di un solo sottoinsieme di tipi di oggetto (anziché di tutti gli oggetti contemporaneamente) può richiedere molto tempo per gli alberi di grandi dimensioni, poiché il server deve controllare e aggiornare tutte le relazioni tra gli oggetti.
:::
