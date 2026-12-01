---
title: Gramps Web mit Docker bereitstellen
description: Schritt-für-Schritt-Anleitung zum Selbsthosten von Gramps Web auf deinem eigenen Server mit Docker Compose.
---

Die bequemste Möglichkeit, Gramps Web auf deinem eigenen Server (oder virtuellen Server) zu hosten, ist Docker Compose.

Wir gehen davon aus, dass Docker und Docker Compose bereits auf deinem System installiert sind. Du kannst Windows, Mac OS oder Linux als Hostsystem verwenden. Zu den unterstützten Architekturen gehören nicht nur x86-64 (Desktop-Systeme), sondern auch ARM-Systeme wie ein Raspberry Pi, der als kostengünstiger, aber dennoch leistungsfähiger (genug) Webserver dienen kann.

:::note
Du musst Gramps nicht auf dem Server installieren, da es im Docker-Image enthalten ist.
:::

## Schritt 1: Docker konfigurieren

Erstelle auf dem Server eine neue Datei namens `docker-compose.yml` und füge den folgenden Inhalt ein: [docker-compose.yml](https://raw.githubusercontent.com/gramps-project/gramps-web-docs/main/examples/docker-compose-base/docker-compose.yml).



Dadurch werden sechs benannte Volumes erstellt, um sicherzustellen, dass alle relevanten Daten beim Neustart des Containers erhalten bleiben.

Setze `GRAMPSWEB_BASE_URL` auf die Adresse, unter der Gramps Web erreichbar sein wird, z. B. `https://gramps.mydomain.com`. Sie wird verwendet, um Links in E-Mails zu erstellen, etwa für das Zurücksetzen von Passwörtern. Um E-Mails zu versenden, füge außerdem die in der [Konfiguration](../configuration/) beschriebenen E-Mail-Einstellungen hinzu.

:::caution
Dadurch wird die API an Port 80 des Hostcomputers **ohne SSL/TLS-Schutz** verfügbar gemacht. Du kannst dies für lokale Tests verwenden, aber veröffentliche sie nicht direkt im Internet, da dies völlig unsicher ist!
:::

## Schritt 2: Zugriff mit SSL/TLS absichern

Die Web-API **muss** über HTTPS im öffentlichen Internet bereitgestellt werden. Es gibt mehrere Möglichkeiten, z. B.

- Verwendung eines Docker-Hostings, das SSL/TLS automatisch einschließt
- Verwendung eines Nginx-Reverse-Proxys mit einem Let's-Encrypt-Zertifikat

Unter [Docker mit Let's Encrypt](../lets_encrypt/) erfährst du, wie du die erstgenannte Möglichkeit einrichtest.

Wenn du Gramps Web ausschließlich in deinem lokalen Netzwerk verwenden möchtest, kannst du diesen Schritt überspringen.

## Schritt 3: Server starten

Führe Folgendes aus:

```
docker compose up -d
```

Beim ersten Start zeigt die App einen Assistenten für die Ersteinrichtung an, mit dem du

- ein Konto für den Besitzer (Administratorbenutzer) erstellen kannst
- einen Familienstammbaum im Gramps-XML-Format (`.gramps`) importieren kannst

## Schritt 4: Mediendateien hochladen

Es gibt mehrere Möglichkeiten, Mediendateien hochzuladen.

- Wenn du Dateien verwendest, die auf demselben Server wie Gramps Web gespeichert sind, kannst du anstelle eines benannten Volumes ein Verzeichnis in den Docker-Container einbinden, also `/home/server_user/gramps_media/:/app/media` anstelle von `gramps_media:/app/media`, und deine Mediendateien dort hochladen.
- Wenn du Mediendateien [auf S3 gehostet](../s3/) hast, kannst du das Add-on „S3 Media Uploader“ verwenden.
- Die wohl bequemste Möglichkeit ist die Verwendung von [Gramps Web Sync](../../administration/sync/).
