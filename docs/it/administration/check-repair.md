---
title: Controllare e verificare i dati
description: Come trovare e correggere gli errori del database e i dati implausibili in un albero genealogico con gli strumenti Controlla e ripara e Verifica i dati.
---

La sezione **Elaborazione dell'albero genealogico** delle [Impostazioni di amministrazione](../settings/) contiene due strumenti che controllano l'albero genealogico: uno per i problemi tecnici nel database e uno per i dati implausibili.

## Controlla e ripara il database

Questo strumento controlla il database di Gramps per individuare incoerenze interne e corregge quelle che è in grado di correggere, in modo analogo allo [strumento Controlla e ripara il database](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) di Gramps Desktop.

Fai clic su **Controlla e ripara** e attendi il completamento dell'indicatore di avanzamento. Il risultato viene mostrato sotto il pulsante:

- Se non sono stati trovati errori, viene visualizzato un messaggio di conferma.
- Se sono stati trovati errori, viene mostrato un riepilogo delle correzioni applicate.

Esegui questo strumento se riscontri errori o comportamenti imprevisti che potrebbero essere causati da incoerenze nel database, come relazioni mancanti tra oggetti.

## Verifica i dati

Mentre [Controlla e ripara il database](#check-and-repair-database) cerca incoerenze *tecniche*, questo strumento cerca dati *implausibili*, in modo analogo allo [strumento Verifica i dati](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) di Gramps Desktop. Segnala situazioni che non sono impossibili, ma che sono abbastanza improbabili da meritare un secondo controllo, come una madre di 12 anni o una persona vissuta fino a 130 anni.

In **Opzioni** puoi modificare le soglie utilizzate dai test: età massima, età minima e massima per sposarsi o avere figli, numero massimo di figli e così via. Puoi anche scegliere se stimare le date mancanti o inesatte e se segnalare date non valide, come il 31 febbraio. Le opzioni modificate vengono ricordate nel browser per l'esecuzione successiva; **Ripristina** ripristina i valori predefiniti.

Fai clic su **Verifica i dati** per iniziare. Il controllo viene eseguito come attività in background e i risultati vengono quindi elencati in **Risultati della verifica dei dati**. Questo strumento non modifica nulla: segnala soltanto ciò che trova.

:::note
Un risultato non costituisce la prova di un errore. Si verificano anche vite molto lunghe e grandi differenze di età, quindi considera i risultati come un elenco di elementi da controllare, non come un elenco di elementi da correggere.
:::
