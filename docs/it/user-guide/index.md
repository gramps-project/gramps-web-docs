---
title: Guida utente
description: 'Come usare Gramps Web: navigazione nell’interfaccia, pagina iniziale e installazione di Gramps Web come app.'
---

Questa sezione documenta le funzionalità disponibili per gli utenti di Gramps Web.

:::note[Non visualizzi tutte le funzionalità?]
Gramps Web usa un sistema di autorizzazioni basato sui ruoli. Alcune funzionalità, come la modifica dei dati, la gestione dei tag o la visualizzazione dei record privati, sono disponibili solo per gli utenti con autorizzazioni sufficienti. Puoi verificare il tuo ruolo attuale in [Impostazioni utente](settings/). Se ti servono ulteriori autorizzazioni, contatta il proprietario del tuo albero genealogico o l’amministratore. Consulta [Sistema degli utenti](../install_setup/users/) per una descrizione di tutti i ruoli.
:::

## Navigazione nell’interfaccia

### Navigazione principale

La barra laterale (o il menu hamburger sui dispositivi mobili) è il modo principale per spostarti tra le sezioni:

- **Home** – il pannello di controllo (vedi sotto)
- **Blog** – storie di genealogia familiare scritte come articoli del blog
- **Albero genealogico** – grafici interattivi dell’albero
- **Cronologia** – visualizzazione cronologica degli eventi nell’albero (richiede una versione sufficientemente recente dell’API di Gramps Web)
- **Mappa** – visualizzazione geografica dei luoghi nell’albero
- **DNA** – strumenti di analisi delle corrispondenze del DNA
- **Elenchi** – visualizza tutti gli oggetti di ogni tipo: Persone, Famiglie, Eventi, Luoghi, Fonti, Citazioni, Archivi, Note
- **Media** – visualizza tutti i file multimediali (foto, documenti ecc.)
- **Assistente** – assistente chat basato sull’IA (se abilitato dall’amministratore)
- **Cronologia modifiche** – oggetti modificati di recente
- **Segnalibri** – i tuoi segnalibri salvati
- **Attività** – attività di ricerca
- **Report** – genera report
- **Esporta** – esporta l’albero genealogico
- **Revisioni** – cronologia completa delle transazioni (visibile ai membri e ai ruoli superiori)

:::note
I tag non vengono più gestiti dalla barra laterale: la gestione dei tag è stata spostata in [Impostazioni di amministrazione](../administration/settings/#tags) (solo proprietario/amministratore). Consulta [Tag](tags/) per sapere come vengono usati i tag.
:::

### Barra superiore dell’app

La barra nella parte superiore di ogni pagina contiene:

- **Aggiungi** (icona più, visibile ai collaboratori e ai ruoli superiori) – apre un menu per creare un nuovo oggetto: Persona, Famiglia, Evento, Luogo, Fonte, Citazione, Archivio, Nota, Oggetto multimediale o Attività
- **Cerca** (lente d’ingrandimento) – apre la pagina di ricerca
- **Campanella** – apre le [notifiche](notifications/), incluse le modifiche apportate da altri utenti e le attività in background completate
- **Icona utente** – apre il menu delle impostazioni: Impostazioni utente, Amministrazione (solo proprietari), Gestisci utenti (solo proprietari), Informazioni di sistema

## La pagina iniziale (pannello di controllo)

Il pannello di controllo viene visualizzato quando accedi per la prima volta. È composto da due colonne:

**Colonna sinistra:**

- **Scheda della persona principale** – mostra il nome, la foto (se disponibile) e le informazioni principali della persona principale scelta, con un link al suo profilo completo e alla navigazione rapida nell’albero genealogico. Fai clic sul pulsante **Imposta persona principale** nella scheda per cercare e selezionare una persona diversa.
- **Anniversari** – compleanni e anniversari imminenti nell’albero, in base alla data odierna.
- **Modificati di recente** – un breve elenco degli oggetti modificati più recentemente, utile per tenere traccia delle modifiche collaborative.

**Colonna destra:**

- **Articoli recenti del blog** – gli ultimi articoli del [blog](blog/), se presenti.
- **Statistiche** – un riepilogo del numero di oggetti nell’albero (numero di persone, famiglie, eventi ecc.).

Quando l’albero è ancora vuoto, il pannello di controllo nasconde i pannelli che non avrebbero nulla da mostrare e visualizza invece una scheda **Per iniziare** per gli utenti con autorizzazioni di modifica: inizialmente offre la possibilità di creare una persona o importare un file di albero genealogico e, una volta presenti delle persone, di collegarle creando una famiglia. La scheda scompare non appena l’albero contiene una famiglia.

Se l’amministratore dell’albero ha configurato una **nota della pagina iniziale** e/o un’**immagine della pagina iniziale**, queste vengono visualizzate in evidenza sopra le colonne principali. Quando entrambe sono impostate, l’immagine appare accanto al testo della nota. Consulta [Impostazioni di amministrazione](../administration/customization/) per sapere come configurarle.

:::tip
Se l’albero è vuoto e hai autorizzazioni di modifica, il pannello di controllo mostra una richiesta "Per iniziare" con pulsanti per aggiungere la prima persona o importare un file di albero genealogico.
:::

## Installazione di Gramps Web come app

Gramps Web è una progressive web app (PWA), il che significa che il browser può installarla insieme alle altre applicazioni invece di mantenerla in una scheda del browser. In questo modo ottiene una propria icona e si apre in una finestra separata, senza la barra degli indirizzi e le barre degli strumenti del browser.

Il metodo di installazione dipende dal browser:

- **Android (Chrome)** – apri il menu e scegli "Installa app" o "Aggiungi alla schermata Home".
- **iOS/iPadOS (Safari)** – tocca il pulsante di condivisione e scegli "Aggiungi alla schermata Home".
- **Desktop (Chrome, Edge)** – fai clic sull’icona di installazione all’estremità destra della barra degli indirizzi oppure usa la voce "Installa" del menu del browser.
- **Desktop (Firefox, Safari)** – l’installazione non è supportata; usa una normale scheda o finestra del browser.

Il funzionamento di Gramps Web non cambia e nessun dato viene memorizzato in modo diverso: è la stessa applicazione, semplicemente presentata come app autonoma.

:::note
Gramps Web deve comunque raggiungere il tuo server per mostrare i tuoi dati, quindi un’app installata non ti permette di consultare il tuo albero genealogico offline.
:::
