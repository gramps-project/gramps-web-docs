---
title: Sistema degli utenti
description: Quali autorizzazioni ha ciascun ruolo utente in Gramps Web e come gli amministratori del server gestiscono gli utenti dalla riga di comando.
---

Gramps Web non è destinato a essere esposto pubblicamente su Internet, ma solo a utenti autenticati. Gli account utente possono essere creati dal proprietario del sito tramite la riga di comando o l'interfaccia web, oppure tramite autoregistrazione e successiva approvazione da parte del proprietario del sito.

## Ruoli utente

Attualmente sono definiti i seguenti ruoli utente.

Ruolo | ID ruolo | Autorizzazioni
-----|---------|------------
Ospite | 0 | Visualizza oggetti non privati
Membro | 1 | Ospite + visualizza oggetti privati
Collaboratore* | 2 | Membro + aggiunge oggetti
Editor | 3 | Collaboratore + modifica ed elimina oggetti
Proprietario | 4 | Editor + gestisce gli utenti
Amministratore | 5 | Proprietario + modifica altri alberi nelle configurazioni con più alberi

La riservatezza di un record viene impostata per ogni singolo record; consulta [Record privati](../../user-guide/privacy/). Per impostazione predefinita nulla è privato, nemmeno le persone viventi.

\* Nota che il ruolo "Collaboratore" è attualmente supportato solo parzialmente; ad esempio, non è possibile aggiungere oggetti famiglia poiché ciò implica una modifica degli oggetti persona Gramps sottostanti dei membri della famiglia. Ti consigliamo di utilizzare gli altri ruoli quando possibile.

## Configurare chi può usare la chat IA

Se hai [configurato la chat IA](../chat/), qui vedrai un'opzione per scegliere quali gruppi di utenti possono usare la funzionalità di chat.

## Gestire gli utenti

Esistono due modi per gestire gli utenti:

- Con le autorizzazioni del proprietario tramite l'interfaccia web
- Dalla riga di comando sul server

L'account del proprietario necessario per accedere per la prima volta all'app web può essere aggiunto nella procedura guidata di onboarding, avviata automaticamente quando accedi a Gramps Web con un database utenti vuoto.

### Gestire gli utenti dalla riga di comando

Quando usi [Docker Compose](../deployment/), il comando di base è

```bash
docker compose run grampsweb python3 -m gramps_webapi user COMMAND [ARGS]
```

`COMMAND` può essere `add`, `set-password` o `delete`. Usa `--help` per `[ARGS]` per visualizzare la sintassi e le possibili opzioni di configurazione.

`set-password NAME` imposta una nuova password per un utente esistente senza richiedere quella precedente, ad esempio quando nessuno riesce più ad accedere e l'e-mail non è configurata per la reimpostazione delle password (Gramps Web API 3.26+). Ti chiede la password due volte senza mostrarla, così la password non finisce nella cronologia della shell. Tutte le sessioni dell'utente vengono terminate.

### Approvare gli utenti autoregistrati

Quando un utente si autoregistra, non gli viene concesso immediatamente l'accesso. Al proprietario dell'albero viene inviata un'e-mail sulla nuova registrazione dell'utente e all'utente viene inviata un'e-mail con la richiesta di confermare il proprio indirizzo e-mail. La conferma corretta dell'indirizzo e-mail cambia il ruolo dell'utente da `unconfirmed` a `disabled`. Finché l'account utente ha uno di questi due ruoli, l'utente non può accedere. Il proprietario dell'albero deve esaminare la richiesta dell'utente e assegnargli un ruolo appropriato prima che possa accedere.
