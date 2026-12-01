---
title: Configurazione di TrueNAS
description: Come installare Gramps Web come app Docker Compose su TrueNAS Community Edition 25.04 o versioni successive.
---

Questa guida spiega come configurare Gramps Web su TrueNAS Community Edition 25.04.

:::caution
Questa guida è destinata a TrueNAS Community Edition 25.04 o versioni successive, che hanno introdotto un nuovo sistema di app basato su Docker Compose. Non è applicabile alle versioni precedenti di TrueNAS.
:::

## Prerequisiti

- TrueNAS Community Edition 25.04 o versioni successive
- Familiarità di base con l'interfaccia web di TrueNAS
- Un dataset per l'archiviazione dei dati di Gramps Web

## Panoramica

TrueNAS Community Edition 25.04 ha introdotto un nuovo sistema di app basato su Docker Compose, che sostituisce il precedente approccio basato sui chart Helm. Questa guida ti accompagnerà nella creazione di un'app personalizzata per Gramps Web utilizzando Docker Compose.

## Passaggio 1: preparare lo spazio di archiviazione

1. Vai a **Datasets** nell'interfaccia web di TrueNAS
2. Crea un nuovo dataset per Gramps Web (ad es. `grampsweb`). Prendi nota del percorso completo di questo dataset, ad es. `/mnt/storage/grampsweb`, poiché ti servirà in seguito.

Crea delle sottodirectory per i vari componenti:
- `users` - Database degli utenti
- `database` - File del database di Gramps
- `media` - File multimediali



## Passaggio 2: creare l'app Docker Compose

1. Vai ad **Apps** nell'interfaccia web di TrueNAS
2. Fai clic su **Discover Apps**
3. Cerca "Gramps Web" e fai clic su di esso
4. Fai clic su "Install"

Verrai indirizzato alla pagina di configurazione dell'app.

## Passaggio 3: configurare l'app

### Configurazione di Gramps Web

- **Fuso orario:** Imposta il tuo fuso orario locale (ad es. `Europe/Berlin`)
- **Password Redis:** Imposta una password per Redis. Verrà utilizzata solo internamente dall'app.
- **Disabilita la telemetria:** lascia questa casella deselezionata – consulta [qui per i dettagli](../telemetry/).
- **Chiave segreta:** è fondamentale impostare un valore robusto e univoco. Consulta la [configurazione del server](../configuration/#existing-configuration-settings) per le istruzioni su come generare una chiave casuale.
- **Variabili d'ambiente aggiuntive:** dovrai impostare tutte le [opzioni di configurazione](../configuration/) aggiuntive come variabili d'ambiente con prefisso `GRAMPSWEB_`. Consulta attentamente la [documentazione sulla configurazione](../configuration/) – ad esempio, tieni presente che nel caso delle variabili d'ambiente i valori booleani devono essere impostati su `true` o `false` (tutto in minuscolo), un errore comune.

Imposta **almeno** `GRAMPSWEB_BASE_URL` sull'URL al quale sarà accessibile la tua istanza di Gramps Web – è necessario per il corretto funzionamento.

Potresti anche voler configurare le impostazioni e-mail in questa fase, necessarie ad esempio per reimpostare le password. Le variabili d'ambiente pertinenti sono:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Tutte le impostazioni di configurazione possono essere modificate in seguito facendo clic su "Edit" nell'interfaccia Apps di TrueNAS.


### Configurazione dello spazio di archiviazione

- **Users Storage**: Seleziona il percorso della directory `users` creata in precedenza.
- **Index Storage**: Puoi lasciare l'impostazione predefinita "ixVolume (Dataset created automatically by the system)"
- **Thumbnail Cache Storage**: Puoi lasciare l'impostazione predefinita "ixVolume (Dataset created automatically by the system)"
- **Cache Storage**: Puoi lasciare l'impostazione predefinita "ixVolume (Dataset created automatically by the system)"
- **Media Storage**: Seleziona il percorso della directory `media` creata in precedenza.
- **Gramps Database Storage**: Seleziona il percorso della directory `database` creata in precedenza.

### Configurazione delle risorse

Ti consigliamo di allocare almeno 2 CPU e 4096 MB di RAM per garantire un funzionamento fluido.


## Passaggio 4: accedere a Gramps Web

Una volta distribuita l'app, puoi accedere a Gramps Web facendo clic sul pulsante "Web UI" nell'interfaccia Apps di TrueNAS. Dovresti visualizzare la procedura guidata di onboarding "Welcome to Gramps Web".

Se vuoi consentire agli utenti di accedere alla tua interfaccia di Gramps Web, **non** esporre direttamente l'app su Internet, ma procedi al passaggio successivo.


## Passaggio 5: configurare un reverse proxy

Per esporre in modo sicuro la tua istanza di Gramps Web agli utenti, ti consigliamo di configurare un reverse proxy. In questo modo potrai gestire i certificati SSL/TLS e controllare l'accesso.

L'opzione più semplice consiste nell'utilizzare l'app ufficiale Nginx Proxy Manager di TrueNAS. Cerca l'app nell'interfaccia Apps di TrueNAS e installala. Puoi lasciare tutte le impostazioni predefinite, ma ti consigliamo di impostare una variabile d'ambiente aggiuntiva: `DISABLE_IPV6` con valore `true`, per evitare potenziali problemi correlati a IPv6.

Una volta completata la distribuzione, apri l'interfaccia web di Nginx Proxy Manager e crea un nuovo host proxy con le seguenti impostazioni:

- Scheme: `http`
- Forward Hostname / IP: il nome host del tuo server TrueNAS (ad es. `truenas`)
- Forward Port: la porta assegnata alla tua app Gramps Web (controlla l'interfaccia Apps di TrueNAS per conoscere la porta esatta)
- Nella scheda "SSL", seleziona "Force SSL"
- In "SSL Certificates", seleziona "Add SSL Certificate" > "Let's Encrypt" per creare un nuovo certificato Let's Encrypt per il tuo dominio.

Consulta la [documentazione di Nginx Proxy Manager](https://nginxproxymanager.com/guide/) per ulteriori dettagli sulla configurazione del router e sull'ottenimento dei certificati SSL.
