---
title: Indice di ricerca
description: Come mantenere aggiornato l'indice di ricerca full-text di un albero Gramps Web e come ricostruirlo.
---

La sezione **Indice di ricerca** delle [Impostazioni di amministrazione](../settings/) mostra lo stato dell'indice di ricerca full-text e ti consente di ricostruirlo.

## Gestire l'indice di ricerca

Gramps Web mantiene un indice di ricerca full-text che normalmente viene aggiornato automaticamente ogni volta che i dati cambiano. L'indicatore di stato mostra quanti oggetti sono attualmente indicizzati rispetto al numero totale di oggetti.

Fai clic su **Aggiorna indice di ricerca** per avviare una ricostruzione completa. Mentre l'attività è in esecuzione in background, viene mostrato un indicatore di avanzamento. Questa operazione è raramente necessaria.

Se un albero non dispone ancora di un indice di ricerca, ad esempio dopo un aggiornamento del server che ha modificato il formato dell'indice, Gramps Web lo crea in background la prima volta che l'albero viene aperto. Durante la creazione, nella sezione viene mostrato "L'indice di ricerca è in fase di creazione." invece dei conteggi, **Aggiorna indice di ricerca** è disabilitato e i risultati della ricerca potrebbero essere incompleti. La creazione viene mostrata nelle [Notifiche](../../user-guide/notifications/) come attività "Aggiorna indice di ricerca".
