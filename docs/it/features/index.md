---
title: Funzionalità
description: 'Panoramica delle funzionalità di Gramps Web: grafici interattivi dell’albero genealogico, mappe, cronologia, assistente IA, strumenti DNA, collaborazione, report ed esportazione dei dati.'
---

Gramps Web è un’app web per la genealogia collaborativa. È basata su [Gramps](https://gramps-project.org/), il programma di genealogia open source, e utilizza gli stessi dati. Puoi eseguirla sul tuo server o usare un provider di hosting.

<a class="gw-button gw-button--primary" href="#demo">Prova la demo</a> <a class="gw-button" href="../install_setup/setup/">Inizia</a>

## Esplora il tuo albero genealogico
<img src="/features/screenshots/fan.png" alt="Grafico a ventaglio che mostra sette generazioni di antenati" width="400" class="align-right" />

### Grafici interattivi dell’albero genealogico

Esplora il tuo albero genealogico come albero degli antenati, albero dei discendenti, grafico a clessidra, grafico delle relazioni, grafico a ventaglio o durata della vita su un asse temporale comune, con grafica interattiva di alta qualità e un numero configurabile di generazioni.

Passa il mouse su una persona per visualizzare una scheda di anteprima con i suoi fatti principali e passa direttamente dal grafico alla pagina con tutti i dettagli.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/timeline.png" alt="Cronologia degli eventi familiari tra gli anni 1940 e 1970" width="400" class="align-left" />

### Cronologia in ordine cronologico

Visualizza tutti gli eventi del tuo albero genealogico disposti su una cronologia orizzontale con zoom. Scorri e ingrandisci attraverso i secoli, quindi filtra fino a una singola persona, a tutti i suoi antenati o discendenti, oppure a tutto ciò che è accaduto in un determinato luogo.

Vedi [Cronologia](../user-guide/timeline/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/map.png" alt="Mappa di Londra con un luogo selezionato, che mostra la relativa foto e gli eventi" width="400" class="align-right" />

### Mappa interattiva

Visualizza tutti i luoghi del tuo albero su una mappa interattiva e ricercabile. Cerca nuovi luoghi direttamente su OpenStreetMap quando ne crei uno, visualizza geograficamente le persone nel tuo database, ricostruisci la vita di una singola persona collegando i suoi eventi con linee sulla mappa oppure scopri dove si concentrano gli eventi della tua famiglia con una mappa di calore.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/ohm.png" alt="Londra sul livello OpenHistoricalMap, con il cursore temporale impostato sul 1707" width="400" class="align-left" />

### Mappe storiche

Trasforma una mappa storica memorizzata come oggetto multimediale in Gramps in una sovrapposizione personalizzata sulla mappa.

Puoi anche passare alle mappe vettoriali storiche del progetto [OpenHistoricalMap](https://www.openhistoricalmap.org/). Usa il cursore temporale per scorrere l’evoluzione dei luoghi nella storia della tua famiglia e visualizzare i luoghi in cui vivevano gli antenati o si sono verificati gli eventi.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/search.png" alt="Risultati della ricerca di "Albert" tra persone, eventi e contenuti multimediali" width="400" class="align-right" />

### Trova qualsiasi cosa

Il motore di ricerca full-text copre tutti i tipi di oggetti di Gramps, incluso il contenuto delle note testuali, e supporta caratteri jolly e operatori logici.

Per query precise, le visualizzazioni degli elenchi di oggetti offrono una modalità di filtro avanzata basata sul [Gramps Object Query Language](../user-guide/goql/), oltre a filtri rapidi per testo, etichetta e privacy.

Dalla pagina di qualsiasi persona, [Ricerca esterna](../user-guide/external-search/) apre una ricerca precompilata su FamilySearch, Ancestry, CompGen e altri siti; puoi anche aggiungere i tuoi.

<div style="clear:both;"></div>

## Costruisci e fai ricerche
<img src="/features/screenshots/tree-edit.png" alt="Albero degli antenati in modalità modifica con la finestra di dialogo per aggiungere un membro della famiglia" width="400" class="align-left" />

### Costruisci il tuo albero direttamente nel grafico

Passa la visualizzazione dell’albero alla modalità modifica e fai crescere il tuo albero genealogico senza uscire dal grafico. Ogni scheda persona include un pulsante **+** per aggiungere un padre, una madre, un figlio o un coniuge, collegando una persona già presente nel database oppure creando subito una persona completamente nuova. Ogni modifica viene salvata immediatamente.

Vedi [Modifica dell’albero genealogico](../user-guide/tree-edit/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/chat.png" alt="L’assistente IA che legge un certificato di nascita e propone nuovi record" width="400" class="align-right" />

### Assistente IA integrato

Fai domande sul tuo albero genealogico nella tua lingua e ricevi risposte basate sui tuoi dati.

L’assistente non si limita a cercare: interroga direttamente il tuo database con una serie di strumenti, filtrando persone, eventi, famiglie e luoghi e calcolando le relazioni tra individui. Puoi vedere quali strumenti sta utilizzando mentre elabora una risposta; le domande più lunghe vengono eseguite come attività in background, così puoi allontanarti e tornare in seguito.

L’assistente è opzionale e deve essere [configurato dall’amministratore del server](../install_setup/chat/) con un provider di modelli IA.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/dna.png" alt="Browser dei cromosomi che mostra i segmenti di DNA condivisi da undici corrispondenze" width="400" class="align-left" />

### Corrispondenze del DNA, browser dei cromosomi e Y-DNA

Carica i dati delle corrispondenze del DNA dal tuo provider di test del DNA, conservali insieme al tuo albero genealogico e visualizza le corrispondenze in un browser interattivo dei cromosomi.

I dati grezzi degli SNP del cromosoma Y possono essere utilizzati per determinare l’[aplogruppo Y-DNA](../user-guide/y-dna/) più probabile di una persona e visualizzare i suoi antenati patrilineari nell’albero del cromosoma Y umano, con stime temporali. L’analisi viene eseguita interamente sul tuo server: nessun dato viene inviato a terze parti.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tag.png" alt="Dipinto con due persone etichettate e gli altri volti rilevati delineati" width="400" class="align-right" />

### Etichetta le persone nelle foto con il rilevamento automatico dei volti

Identifica gli antenati nelle vecchie foto di famiglia insieme ai tuoi parenti. I volti vengono rilevati automaticamente, quindi per etichettare una persona bastano due clic.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/tasks.png" alt="Elenco delle attività di ricerca con stato, priorità ed etichette" width="400" class="align-left" />

### App integrata per la gestione delle attività

Gramps Web include un’app integrata per la gestione delle attività, per organizzare e pianificare le tue ricerche genealogiche. Visualizza le attività come elenco o come bacheca, assegna a ciascuna uno stato, una priorità e delle etichette, documenta i tuoi progressi in una descrizione con testo formattato e allega i contenuti multimediali raccolti lungo il percorso.

Le attività vengono memorizzate come fonti nel database di Gramps, quindi fanno parte dei tuoi dati genealogici e possono essere consultate e modificate anche in Gramps Desktop.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/blog.png" alt="Articolo del blog sull’identificazione delle persone in una fotografia di famiglia" width="400" class="align-right" />

### Blog genealogico incluso

Riassumi le tue ricerche sotto forma di articoli di blog con immagini e condividili con i tuoi parenti. Un editor dedicato rende semplice scrivere un nuovo articolo. Tutti i dati vengono memorizzati nel database di Gramps.

<div style="clear:both;"></div>

## Collabora
<img src="/features/screenshots/list.png" alt="Elenco delle persone nell’albero genealogico" width="400" class="align-left" />

### Livelli di privacy e accesso degli utenti

Puoi [contrassegnare i record come privati](../user-guide/privacy/), fino a un singolo nome, collegamento a un evento o corrispondenza del DNA, e controllare quali utenti possono visualizzare i record privati. I record privati vengono filtrati a livello di database per garantire la massima sicurezza. Inoltre, puoi controllare cosa gli utenti possono aggiungere e modificare.

Gli utenti possono accedere con una password oppure tramite un provider di identità esterno usando [OpenID Connect](../install_setup/oidc/): Google e Microsoft sono disponibili immediatamente, oltre a provider personalizzati come Keycloak, Authentik e Authelia.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/revisions.png" alt="Una revisione che mostra i campi modificati in un record persona" width="400" class="align-right" />

### Cronologia completa delle revisioni, con annullamento

Ogni modifica al tuo albero genealogico viene registrata. Esplora la cronologia completa raggruppata per transazione, analizza qualsiasi modifica individuale per vedere esattamente quali campi sono stati aggiunti, rimossi o modificati e annulla una transazione se si rivela un errore. La pagina di ogni oggetto dispone inoltre di una scheda delle revisioni che mostra chi lo ha modificato e quando.

Vedi [Cronologia delle revisioni](../user-guide/revisions/).

<div style="clear:both;"></div>

---

<img src="/features/screenshots/sync.png" alt="Menu Strumenti di Gramps Desktop con la voce Gramps Web Sync" width="300" class="align-left" />

### Integrazione completa con Gramps Desktop

Gramps Web utilizza lo stesso modello di dati e lo stesso database di [Gramps Desktop](https://gramps-project.org/). Puoi consultare e modificare tutti gli stessi [tipi di record](https://gramps-project.org/wiki/index.php/Gramps_Data_Model): persone, famiglie, eventi, luoghi, archivi, fonti, citazioni, oggetti multimediali e note.

Con il [componente aggiuntivo Gramps Web Sync](../administration/sync/) per Gramps Desktop, puoi sincronizzare i tuoi dati in entrambe le direzioni, così puoi continuare a lavorare in Gramps Desktop e Gramps Web affiancati.

<div style="clear:both;"></div>

## Report ed esportazione dei dati
<img src="/features/screenshots/report.png" alt="Report degli antenati generato come PDF" width="400" class="align-right" />

### Genera report stampabili

Gramps Web è basato sullo stesso nucleo di Gramps Desktop, quindi puoi generare direttamente dal browser quasi tutti i [report](https://gramps-project.org/wiki/index.php/Gramps_6.0_Wiki_Manual_-_Reports) supportati dall’app desktop, inclusi grafici delle relazioni o report in formato libro come PDF.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/export.png" alt="Pagina di esportazione con l’elenco dei formati di file disponibili" width="300" class="align-left" />

### Nessun vincolo: importazione ed esportazione dei dati

Importa dati in vari formati, inclusi Gramps XML e GEDCOM, e scarica tutti i tuoi dati in qualsiasi momento: dati dell’albero genealogico, file multimediali e account utente, per i backup o per trasferirli su un server diverso.

Le importazioni possono essere visualizzate in anteprima come simulazione prima che venga scritto qualsiasi dato, e un backup completo può essere ripristinato nell’albero.

<div style="clear:both;"></div>

## Usalo ovunque
<img src="/features/screenshots/mobile.png" alt="La stessa pagina persona su un computer desktop e su un telefono" width="400" class="align-right" />

### Funziona su ogni dispositivo

Usa Gramps Web su qualsiasi dispositivo dotato di browser web: carica foto, crea o modifica record oppure mostra il tuo albero genealogico ai parenti durante la prossima riunione di famiglia.

Gramps Web è una progressive web app: installala nella schermata iniziale o sul desktop e si comporterà come un’app nativa. Sul desktop, le [scorciatoie da tastiera](../user-guide/shortcuts/) ti permettono di raggiungere qualsiasi funzione con pochi tasti: premi `?` per visualizzarle tutte.

<div style="clear:both;"></div>

---

<img src="/features/screenshots/lang.png" alt="Menu di selezione della lingua" width="300" class="align-left" />

### Completamente internazionalizzato

Usa l’interfaccia in una qualsiasi delle oltre 50 lingue tradotte dalla comunità di Gramps.

<div style="clear:both;"></div>

## E molto altro

- **Notifiche e attività in background**: importazioni, esportazioni, report e ricostruzioni degli indici vengono eseguiti in background, con avanzamento ed errori raccolti in un unico punto
- **Etichette, segnalibri e cronologia**: organizza gli oggetti con etichette a colori e torna a ciò su cui stavi lavorando
- **Modifica in blocco**: seleziona più oggetti nelle visualizzazioni elenco per eliminarli contemporaneamente oppure unire oggetti duplicati
- **Visualizzazioni elenco personalizzabili**: scegli quali colonne mostrare e filtra per testo, etichetta o privacy
- **Riconoscimento del testo (OCR)**: estrai il testo dai documenti scansionati nella tua galleria multimediale
- **Verifica dei dati**: controlla il tuo albero per individuare date implausibili e altri problemi nei dati
- **Calendari**: inserisci le date nei calendari gregoriano, giuliano, ebraico, della Repubblica francese, persiano, islamico o svedese
- **Personalizzalo**: assegna al tuo sito un nome, colori del tema e testo e immagine della pagina iniziale

## Demo

Per accedere alla demo, usa una delle seguenti coppie nome utente/password. Ognuna rappresenta uno dei ruoli utente in Gramps Web.

`owner / owner` <br>
`editor / editor` <br>
`contributor / contributor` <br>
`member / member`

La demo viene reimpostata ogni due ore, quindi tutte le modifiche che apporti sono temporanee.

<a class="gw-button gw-button--primary" href="https://demo.grampsweb.org/">Vai all’accesso della demo</a>

### Ringraziamenti

La demo è gentilmente supportata da DigitalOcean.

<a href="https://www.digitalocean.com/?refcode=b1d13ebe86ac&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge"><img src="https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%202.svg" alt="Badge referral DigitalOcean" /></a>
