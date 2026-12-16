---
title: CPU- und Speichernutzung begrenzen
description: So reduzierst du die CPU- und Speichernutzung eines Gramps-Web-Servers, indem du die Anzahl der Gunicorn- und Celery-Worker begrenzt.
---

In der empfohlenen Docker-basierten Einrichtung verwendet Gramps Web [Gunicorn](https://gunicorn.org/), um das
Backend bereitzustellen, und [Celery](https://docs.celeryq.dev) für Hintergrundaufgaben. In beiden Fällen können mehrere Worker-
Prozesse parallel ausgeführt werden, wodurch die Anwendung aus Sicht der Benutzer reaktionsfähiger wird.
Eine Erhöhung der Anzahl der Worker steigert jedoch auch die verwendete RAM-Menge (selbst wenn die Anwendung im Leerlauf ist),
und die parallele Verarbeitung von Anfragen kann zu einer hohen CPU-Auslastung führen (insbesondere wenn viele Benutzer
die Anwendung gleichzeitig verwenden). Sowohl Gunicorn als auch Celery ermöglichen es, die Anzahl der parallelen Worker zu begrenzen.

## Informationen über dein System abrufen

Unter Linux kannst du die Anzahl der auf deinem System verfügbaren Kerne mit folgendem Befehl überprüfen:

```bash
lscpu | grep CPU
```

Um zu sehen, wie viel Speicher und Swap-Speicher dir zur Verfügung stehen, verwende

```bash
free -h
```


## Anzahl der Gunicorn-Worker begrenzen

Die einfachste Möglichkeit, die Anzahl der Gunicorn-Worker bei Verwendung des standardmäßigen Gramps-Web-
Docker-Images festzulegen, besteht darin, die Umgebungsvariable `GUNICORN_NUM_WORKERS` zu setzen, z. B. indem du sie
in der Datei `docker-compose.yml` unter „environment“ definierst.

```yaml
services:
  grampsweb:
    environment:
      GUNICORN_NUM_WORKERS: 2
```

Siehe [die Gunicorn-Dokumentation](https://gunicorn.org/design/#how-many-workers), um die ideale
Anzahl der Worker zu bestimmen.

:::note
Das Docker-Image startet Gunicorn mit der Option `--preload`, sodass die Worker den Speicher der geladenen Anwendung gemeinsam nutzen und jeder zusätzliche Worker weniger Speicher benötigt. Wenn du den Gunicorn-Befehl überschreibst, behalte `--preload` bei, um davon zu profitieren.
:::

## Anzahl der Celery-Worker begrenzen

Um die Anzahl der Celery-Worker festzulegen, passe die Einstellung `concurrency` in der Docker-Compose-Datei an:

```yaml
  grampsweb_celery:
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2
```

Siehe [die Celery-Dokumentation](https://docs.celeryq.dev/en/stable/userguide/workers.html#concurrency), um die ideale
Anzahl der Worker zu bestimmen.

:::note
Wenn das Flag `concurrency` weggelassen wird (wie es bis v2.5.0 in der Gramps-Web-Dokumentation der Fall war), wird standardmäßig
die Anzahl der auf dem System verfügbaren CPU-Kerne verwendet, was eine beträchtliche Menge an Speicher verbrauchen kann.
:::
