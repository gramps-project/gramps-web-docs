---
title: Verwenden einer PostgreSQL-Datenbank
description: So speicherst du Gramps-Web-Familienstammbäume, die Benutzerdatenbank und den Suchindex in PostgreSQL statt in SQLite.
---

Standardmäßig speichert Gramps Web jeden Familienstammbaum in einer eigenen SQLite-Datenbankdatei. Dafür ist kein zusätzlicher Dienst erforderlich, Sicherungen sind so einfach wie das Kopieren von Dateien, und diese Lösung funktioniert für die meisten Installationen gut, einschließlich solcher, die [mehrere Stammbäume hosten](../multi-tree/).

Alternativ können Familienstammbäume auf einem PostgreSQL-Server mit dem Add-on SharedPostgreSQL gehostet werden, das alle Stammbäume in einer einzigen Datenbank speichert. Das kann sinnvoll sein, wenn du bereits einen PostgreSQL-Server betreibst und Sicherungen sowie Überwachung dort verwalten möchtest oder wenn du erwartest, dass viele Benutzer gleichzeitig Änderungen vornehmen. PostgreSQL kann auch die [Benutzerdatenbank](#using-a-postgresql-database-for-the-user-database) und den [Suchindex](#using-a-postgresql-database-for-the-search-index) hosten, unabhängig davon, wo die Familienstammbäume gespeichert sind.

:::caution[PostgreSQL-Add-on veraltet]
Das ältere PostgreSQL-Add-on, das einen einzelnen Familienstammbaum pro Datenbank speichert, ist seit Gramps Web API 3.24 veraltet und wird in Gramps Web API 4.0 nicht mehr unterstützt, da es nicht mit dem Hosten mehrerer Stammbäume kompatibel ist, das in dieser Version zum Standard wird. Wenn du es verwendest, siehe [Verschieben eines Stammbaums vom PostgreSQL-Add-on zu SharedPostgreSQL](#moving-a-tree-from-the-postgresql-addon-to-sharedpostgresql).
:::

## Einrichten des PostgreSQL-Servers

Am einfachsten betreibst du den PostgreSQL-Server in einem Container auf demselben Docker-Host wie Gramps Web und verwendest dafür Docker Compose.

Gramps benötigt auf dem PostgreSQL-Server installierte Gebietsschemata, um Objekte in verschiedenen Sprachen korrekt zu sortieren. Die standardmäßigen PostgreSQL-Images enthalten keine. Das Image [`gramps-postgres`](https://github.com/DavidMStraub/gramps-postgres-docker/) fügt sie hinzu. Um es zu verwenden, füge den folgenden Abschnitt zu deiner `docker-compose.yml` hinzu:
```yaml
  postgres_gramps:
    image: ghcr.io/davidmstraub/gramps-postgres:latest
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD: postgres_password_admin
      POSTGRES_PASSWORD_GRAMPS: postgres_password_gramps
      POSTGRES_PASSWORD_GRAMPS_USER: postgres_password_gramps_user
    volumes:
      - postgres_data:/var/lib/postgresql/data
```
Füge außerdem `postgres_data:` als Schlüssel unter dem Abschnitt `volumes:` dieser YAML-Datei hinzu. Das Image enthält zwei Datenbanken, jeweils mit eigenem Benutzer und Passwort: `gramps` für die genealogischen Daten und `grampswebuser` für die Gramps-Web-Benutzerdatenbank.

Wenn du stattdessen deinen eigenen PostgreSQL-Server verwendest, erstelle eine Datenbank namens `gramps`, in der der konfigurierte Benutzer Tabellen erstellen kann, und stelle sicher, dass die von deinen Benutzern benötigten Gebietsschemata installiert sind.

## Konfigurieren von Gramps Web

Neue Familienstammbäume werden in der SharedPostgreSQL-Datenbank erstellt, wenn Gramps Web im [Mehrstammbaum-Modus](../multi-tree/) ausgeführt wird und die Konfigurationsoption `NEW_DB_BACKEND` auf `sharedpostgresql` gesetzt ist. Füge bei der oben beschriebenen Docker-Compose-Einrichtung Folgendes unter dem Schlüssel `environment:` des Dienstes `grampsweb` in `docker-compose.yml` hinzu:

```yaml
      # enable multi-tree mode
      GRAMPSWEB_TREE: "*"
      GRAMPSWEB_MEDIA_PREFIX_TREE: true
      # create new trees in the SharedPostgreSQL database
      GRAMPSWEB_NEW_DB_BACKEND: sharedpostgresql
      # The host and port of the PostgreSQL server. The
      # host is the name of the PostgreSQL service above
      GRAMPSWEB_POSTGRES_HOST: postgres_gramps
      GRAMPSWEB_POSTGRES_PORT: 5432
      # The credentials must agree with the ones used for
      # the PostgreSQL container
      GRAMPSWEB_POSTGRES_USER: gramps
      GRAMPSWEB_POSTGRES_PASSWORD: postgres_password_gramps
```

Eine Beschreibung all dieser Optionen findest du unter [Konfiguration](../configuration/). Beachte, dass Host und Port beim Erstellen mit jedem Stammbaum gespeichert werden. Eine spätere Änderung wirkt sich daher nur auf neue Stammbäume aus.

## Erstellen eines Stammbaums und Importieren von Daten

Um einen neuen Stammbaum zu erstellen, sende wie unter [Einrichtung zum Hosten mehrerer Stammbäume](../multi-tree/#create-a-new-tree) beschrieben eine POST-Anfrage an den Endpunkt `/trees/`. Die Antwort enthält die ID des neuen Stammbaums, die du zum [Erstellen des Kontos des Stammbaumbesitzers](../../administration/owner/#multi-tree-setup-create-tree-owner-account) benötigst.

Sobald der Stammbaumbesitzer sich angemeldet hat, kann er über die Weboberfläche einen vorhandenen Familienstammbaum [importieren](../../administration/import/), zum Beispiel eine aus Gramps Desktop exportierte Gramps-XML-Datei.

## Verwenden einer PostgreSQL-Datenbank für die Benutzerdatenbank

Die Benutzerdatenbank ist normalerweise eine SQLite-Datei, unabhängig davon, wo die Familienstammbäume gehostet werden. Um stattdessen PostgreSQL zu verwenden, setze die Konfigurationsoption `USER_DB_URI` auf eine URL einer PostgreSQL-Datenbank. Verwende beim oben beschriebenen Image `gramps-postgres` dessen Datenbank `grampswebuser`:
```
postgresql://grampswebuser:postgres_password_gramps_user@postgres_gramps:5432/grampswebuser
```

## Verwenden einer PostgreSQL-Datenbank für den Suchindex

Der Suchindex wird standardmäßig ebenfalls in SQLite gespeichert. Um stattdessen PostgreSQL zu verwenden, setze die Konfigurationsoption `SEARCH_INDEX_DB_URI` auf eine URL einer PostgreSQL-Datenbank. Beim oben beschriebenen Image `gramps-postgres` kannst du dessen Datenbank `gramps` verwenden, unabhängig davon, ob deine Familienstammbäume ebenfalls dort gehostet werden:
```
postgresql://gramps:postgres_password_gramps@postgres_gramps:5432/gramps
```

Der Suchindex benötigt PostgreSQL 12 oder neuer.

## Verschieben eines Stammbaums vom PostgreSQL-Add-on zu SharedPostgreSQL

Ältere Installationen hosten möglicherweise ihren Familienstammbaum mit dem PostgreSQL-Add-on, das einen einzelnen Stammbaum pro Datenbank speichert und veraltet ist. Um herauszufinden, welches Add-on ein Stammbaum verwendet, sieh dir die Datei `database.txt` im Unterverzeichnis des Stammbaums im Gramps-Datenbankverzeichnis an: Sie enthält `postgresql` für das veraltete PostgreSQL-Add-on und `sharedpostgresql` für SharedPostgreSQL.

Um einen Stammbaum innerhalb derselben Installation vom PostgreSQL-Add-on zu SharedPostgreSQL zu verschieben und dabei deine Benutzerkonten und Mediendateien beizubehalten:

1. [Exportiere deinen Familienstammbaum](../../administration/export/#export-the-family-tree-as-gramps-xml) als Gramps-XML-Datei (`.gramps`) und verwende dabei ein Konto, das private Datensätze anzeigen kann.
2. Ändere deine Konfiguration wie unter [Konfigurieren von Gramps Web](#configuring-gramps-web) beschrieben. Du kannst deinen vorhandenen `gramps-postgres`-Container weiterverwenden.
3. [Erstelle einen neuen Stammbaum](../multi-tree/#create-a-new-tree) und notiere dir dessen Stammbaum-ID.
4. Weise deine vorhandenen Benutzerkonten dem neuen Stammbaum zu, wie unter [Vorhandene Benutzerdatenbank migrieren](../multi-tree/#migrate-existing-user-database) beschrieben.
5. Verschiebe deine Mediendateien an den für den neuen Stammbaum erwarteten Speicherort, wie unter [Vorhandene Mediendateien migrieren](../multi-tree/#migrate-existing-media-files) beschrieben.
6. Melde dich an und [importiere](../../administration/import/) die Gramps-XML-Datei in den neuen Stammbaum.

Behalte die Gramps-XML-Datei, bis du überprüft hast, dass der neue Stammbaum vollständig ist.

Wenn du stattdessen zu einer separaten Gramps-Web-Installation wechselst, befolge die Schritte unter [Zu einer anderen Gramps-Web-Instanz wechseln](../../administration/export/#move-to-a-different-gramps-web-instance).

## Probleme

Bei Problemen überwache bitte die Protokollausgabe von Gramps Web und dem PostgreSQL-Server. Im Fall von Docker erreichst du dies mit

```
docker compose logs grampsweb
docker compose logs postgres_gramps
```

Wenn du vermutest, dass ein Problem mit Gramps Web (oder der Dokumentation) vorliegt, melde bitte ein Issue [auf GitHub](https://github.com/gramps-project/gramps-web-api/issues).
