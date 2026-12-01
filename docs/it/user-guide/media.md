---
title: Aggiungere file multimediali
description: Come aggiungere foto, documenti e altri file multimediali a Gramps Web e collegarli a persone e altri oggetti, incluso il riconoscimento del testo (OCR).
---

Esistono due modi per aggiungere un nuovo file multimediale (un'immagine, un file audio, un video o qualsiasi altro file) e i file multimediali esistenti possono essere collegati a nuovi oggetti durante la loro creazione:

## Aggiungere un nuovo file multimediale autonomo

Per aggiungere un file multimediale autonomo, fai clic sull'icona + nella barra dell'app in alto e seleziona "Oggetto multimediale".

Fai clic su "seleziona un file" per selezionare un file dal tuo computer. Su un dispositivo mobile, facendo clic su questo pulsante potrai scattare direttamente una foto con la fotocamera del dispositivo.

Facoltativamente,

- inserisci una descrizione del file multimediale in "titolo"
- inserisci una data
- imposta il file multimediale come privato (in questo modo sarà visibile solo agli utenti con autorizzazioni sufficienti)

Fai clic su "aggiungi" per caricare il file e creare l'oggetto multimediale.

## Aggiungere un nuovo file multimediale e collegarlo a un altro oggetto

I seguenti tipi di oggetti in Gramps possono avere oggetti multimediali allegati: persone, famiglie, eventi, luoghi, fonti e citazioni.

Nella vista dettagliata di qualsiasi oggetto, fai clic sul pulsante blu di modifica nell'angolo in basso a destra (se non lo vedi, il tuo utente non dispone delle autorizzazioni di modifica). Fai clic sulla scheda "galleria", quindi fai clic sul pulsante blu +.

Si aprirà una finestra di dialogo con gli stessi campi descritti nella sezione precedente. Fai clic su "salva" per caricare il file, aggiungere un nuovo oggetto multimediale e collegarlo all'oggetto visualizzato.

## Immagini del profilo

La prima immagine nella galleria di una persona viene utilizzata come immagine del profilo. In modalità di modifica, è contrassegnata dal badge "Immagine del profilo". Per utilizzare un'immagine diversa, spostala nella prima posizione con i pulsanti freccia sulle miniature della galleria oppure trascinala: con il mouse, premi la miniatura e spostala; su uno schermo touch, tienila premuta finché non viene sollevata.
Se una persona non ha ancora file multimediali, in modalità di modifica viene invece mostrato un segnaposto **Aggiungi immagine del profilo**. Fai clic su di esso per caricare un nuovo file multimediale o selezionarne uno esistente.

## Collegare file multimediali esistenti durante la creazione di un oggetto

Quando crei una nuova persona, famiglia, evento, luogo, fonte o citazione, il modulo contiene una sezione "Multimedia". Qui puoi selezionare uno o più oggetti multimediali esistenti, che verranno collegati al nuovo oggetto quando lo salvi.

Quando crei una persona insieme ai suoi eventi di nascita e morte, gli oggetti multimediali selezionati vengono collegati solo alla persona, non agli eventi.

## Sfogliare i file multimediali

La vista dei file multimediali mostra gli oggetti multimediali come una galleria di miniature o come un elenco; la scelta viene ricordata dal browser. Come le altre [viste elenco](../lists/), può essere ordinata (anche per data), filtrata e utilizzata per selezionare ed eliminare file multimediali in blocco.

Facendo clic su un riquadro nella galleria, il file multimediale si apre nel lightbox. Usa i tasti freccia, scorri oppure fai clic sui pulsanti freccia per scorrere i risultati filtrati e ordinati, anche tra pagine diverse. Il pulsante **Dettagli** nel lightbox apre la pagina dell'oggetto multimediale. Facendo clic su una riga nel layout a elenco, la pagina dell'oggetto multimediale si apre direttamente.

I video vengono mostrati con una miniatura e un pulsante di riproduzione. I file audio e video possono essere riprodotti nella pagina dell'oggetto multimediale, nel lightbox, nei [post del blog](../blog/) e quando vengono incorporati nelle note.

## Riconoscimento del testo (OCR)

Se l'amministratore del server ha abilitato il supporto OCR, sotto l'immagine nella vista dettagliata di un oggetto multimediale viene visualizzato un pulsante "Riconoscimento del testo".

Fai clic su "Riconoscimento del testo", scegli la lingua del testo mostrato nell'immagine, quindi fai clic su "Esegui". L'immagine viene elaborata con [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) e il testo riconosciuto viene visualizzato sotto.

Se il tuo utente dispone delle autorizzazioni di modifica, fai clic su "Salva come nota" per creare una nuova nota (di tipo "Trascrizione") contenente il testo riconosciuto e collegarla all'oggetto multimediale.

:::tip
La precisione dell'OCR dipende fortemente dalla qualità dell'immagine e dalla lingua selezionata. Se il risultato non è corretto, prova una lingua diversa; ad esempio, per i documenti storici tedeschi spesso è necessaria la variante Fraktur anziché il tedesco standard.
:::
