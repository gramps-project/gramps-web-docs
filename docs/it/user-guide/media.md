---
title: Aggiungere file multimediali
description: Come aggiungere foto, documenti e altri file multimediali a Gramps Web e collegarli a persone e altri oggetti, inclusi il riconoscimento del testo (OCR).
---

Esistono due modi per aggiungere un nuovo file multimediale (un'immagine, un file audio, un video o qualsiasi altro file); inoltre, i file multimediali esistenti possono essere collegati a nuovi oggetti durante la loro creazione:

## Aggiungere un nuovo file multimediale autonomo

Per aggiungere un file multimediale autonomo, fai clic sull'icona + nella barra dell'app in alto e seleziona "Oggetto multimediale".

Fai clic su "seleziona un file" per selezionare un file dal tuo computer. Su un dispositivo mobile, facendo clic su questo pulsante potrai scattare direttamente una foto con la fotocamera del dispositivo.

Facoltativamente,

- inserisci una descrizione del file multimediale in "titolo"
- inserisci una data
- imposta il file multimediale come privato (in questo modo sarà visibile solo agli utenti con autorizzazione sufficiente)

Fai clic su "aggiungi" per caricare il file e creare l'oggetto multimediale.

## Aggiungere un nuovo file multimediale e collegarlo a un altro oggetto

In Gramps, i seguenti tipi di oggetto possono avere oggetti multimediali allegati: persone, famiglie, eventi, luoghi, fonti e citazioni.

Nella vista dettagliata di qualsiasi oggetto, fai clic sul pulsante blu di modifica in basso a destra (se non lo vedi, il tuo utente non dispone delle autorizzazioni di modifica). Fai clic sulla scheda "galleria" e poi sul pulsante blu +.

Si aprirà una finestra di dialogo che offre gli stessi campi descritti nella sezione precedente. Fai clic su "salva" per caricare il file, aggiungere un nuovo oggetto multimediale e collegarlo all'oggetto visualizzato.

Anche i moduli per i nuovi oggetti nel menu + della barra dell'app in alto possono caricare un nuovo file multimediale. I collaboratori, che possono aggiungere ma non modificare gli oggetti, possono selezionare lì solo file multimediali esistenti.

## Immagini del profilo

La prima immagine nella galleria di una persona viene utilizzata come immagine del profilo. In modalità di modifica, è contrassegnata dall'etichetta "Immagine del profilo". Per utilizzare un'immagine diversa, spostala nella prima posizione con i pulsanti freccia sulle miniature della galleria oppure trascinala lì: con il mouse, premi la miniatura e spostala; su uno schermo tattile, tienila premuta finché non viene selezionata.
Se una persona non ha ancora file multimediali, in modalità di modifica viene mostrato invece un segnaposto **Aggiungi immagine del profilo**. Fai clic su di esso per caricare un nuovo file multimediale o selezionarne uno esistente.

## Collegare file multimediali esistenti durante la creazione di un oggetto

Quando crei una nuova persona, famiglia, evento, luogo, fonte o citazione, il modulo contiene una sezione "File multimediali". Qui puoi selezionare uno o più oggetti multimediali esistenti, che verranno collegati al nuovo oggetto quando lo salvi.

Quando crei una persona insieme ai suoi eventi di nascita e morte, gli oggetti multimediali selezionati vengono collegati solo alla persona, non agli eventi.

## Consultare i file multimediali

La vista dei file multimediali mostra gli oggetti multimediali come una galleria di miniature o come un elenco; la scelta viene ricordata nel browser. Come le altre [viste elenco](../lists/), può essere ordinata (anche per data), filtrata e utilizzata per selezionare ed eliminare più file multimediali contemporaneamente.

Facendo clic su un riquadro nella galleria, il file multimediale viene aperto nel lightbox. Usa i tasti freccia, scorri oppure fai clic sui pulsanti freccia per spostarti tra i risultati filtrati e ordinati, anche tra pagine diverse. Il pulsante **Dettagli** nel lightbox apre la pagina dell'oggetto multimediale. Facendo clic su una riga nella visualizzazione a elenco, la pagina dell'oggetto multimediale viene aperta direttamente.

I video vengono mostrati con una miniatura e un pulsante di riproduzione. I file audio e video possono essere riprodotti nella pagina dell'oggetto multimediale, nel lightbox, nei [post del blog](../blog/) e quando vengono incorporati nelle note.

## Riconoscimento del testo (OCR)

Se l'amministratore del server ha abilitato il supporto OCR, nella vista dettagliata di un oggetto multimediale viene visualizzato un pulsante "Riconoscimento del testo" sotto l'immagine.

Fai clic su "Riconoscimento del testo", scegli la lingua del testo mostrato nell'immagine, quindi fai clic su "Esegui". L'immagine viene elaborata con [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) e il testo riconosciuto viene visualizzato sotto.

Se il tuo utente dispone delle autorizzazioni di modifica, fai clic su "Salva come nota" per creare una nuova nota (di tipo "Trascrizione") contenente il testo riconosciuto e collegarla all'oggetto multimediale.

:::tip
La precisione dell'OCR dipende molto dalla qualità dell'immagine e dalla lingua selezionata. Se il risultato sembra errato, prova una lingua diversa: ad esempio, per i documenti storici tedeschi spesso è necessaria la variante Fraktur invece del tedesco standard.
:::
