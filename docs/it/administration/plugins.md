---
title: Plugin
description: Come i proprietari degli alberi installano, aggiornano e rimuovono i plugin di Gramps Web e perché ogni utente deve attivarli.
---

I plugin estendono Gramps Web con funzionalità aggiuntive. La [lista dei plugin](../../plugins/) mostra quelli disponibili. I proprietari degli alberi li installano per il proprio albero in **Impostazioni > Plugin**.

:::note[I plugin devono essere abilitati sul server]
I plugin sono disattivati per impostazione predefinita. Se non vedi **Plugin** nelle impostazioni, chi gestisce il tuo server deve prima impostare [`pluginsEnabled`](../../install_setup/frontend-config/#plugins). È necessario Gramps Web 26.12.0 o versione successiva.
:::

## Prima di installare un plugin

Un plugin viene eseguito con le autorizzazioni della persona che lo utilizza: può leggere, modificare ed eliminare qualsiasi elemento a cui tale persona ha accesso, compresi i record privati.

I plugin sono software di terze parti, sviluppati indipendentemente da Gramps Web. Un responsabile di Gramps Web esamina un plugin prima che venga inserito per la prima volta nella lista, ma non ogni nuova versione. Installa solo plugin di cui ti fidi; il relativo codice sorgente è collegato nella lista.

## Ogni utente attiva i plugin

L'installazione di un plugin lo rende disponibile a tutti nell'albero, ma viene eseguito solo per gli utenti che accettano di utilizzarlo. Tu lo accetti installandolo; tutti gli altri devono attivare **Carica** in **Impostazioni > Plugin**.

Questa scelta si applica a un solo browser, quindi deve essere effettuata nuovamente su un altro dispositivo. Si applica anche a una sola versione: dopo un aggiornamento che modifica il codice del plugin, gli utenti devono attivare nuovamente **Carica**.

Per aggiungere le pagine di un plugin al menu principale per tutti, attiva **Mostra nel menu**. Gli utenti che non caricano il plugin non le vedranno.

## Aggiornamenti

Le nuove versioni non vengono mai installate automaticamente. Quando ne è disponibile una, accanto al plugin installato vengono visualizzati un pulsante **Aggiorna** e le note di rilascio.

Se una versione si rivela dannosa, i responsabili possono ritirarla. Gramps Web smette quindi di caricarla e mostra invece il motivo.

## Se un plugin non viene caricato

- **Gramps Web non è fornito tramite HTTPS.** I browser forniscono la funzione che verifica il codice di un plugin solo nelle pagine HTTPS e su `localhost`, quindi i plugin non vengono caricati a un indirizzo come `http://192.168.1.10:5055`. Consulta [Docker con Let's Encrypt](../../install_setup/lets_encrypt/) per un modo di configurare HTTPS.
- **Hai effettuato l'accesso come amministratore.** I plugin non vengono mai eseguiti con il ruolo Admin, che ha accesso a tutti gli alberi sul server. Gli amministratori possono installarli, ma per utilizzarli devono avere un account con il ruolo Owner o un ruolo inferiore.
- **Il server invia una Content Security Policy.** Deve [consentire i plugin](../../install_setup/frontend-config/#plugins).
