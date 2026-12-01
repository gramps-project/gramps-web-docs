---
title: TrueNAS-Einrichtung
description: So installierst du Gramps Web als Docker-Compose-App auf TrueNAS Community Edition 25.04 oder höher.
---

Diese Anleitung erklärt, wie du Gramps Web auf TrueNAS Community Edition 25.04 einrichtest.

:::caution
Diese Anleitung ist für TrueNAS Community Edition 25.04 oder höher vorgesehen, das ein neues Docker-Compose-basiertes App-System eingeführt hat. Sie gilt nicht für frühere Versionen von TrueNAS.
:::

## Voraussetzungen

- TrueNAS Community Edition 25.04 oder höher
- Grundlegende Vertrautheit mit der TrueNAS-Weboberfläche
- Ein Dataset zum Speichern der Gramps-Web-Daten

## Übersicht

TrueNAS Community Edition 25.04 führte ein neues Docker-Compose-basiertes App-System ein, das den vorherigen Helm-Chart-basierten Ansatz ersetzt. Diese Anleitung führt dich durch die Erstellung einer benutzerdefinierten App für Gramps Web mit Docker Compose.

## Schritt 1: Speicher vorbereiten

1. Navigiere in der TrueNAS-Weboberfläche zu **Datasets**
2. Erstelle ein neues Dataset für Gramps Web (z. B. `grampsweb`). Notiere den vollständigen Pfad zu diesem Dataset, z. B. `/mnt/storage/grampsweb`, da du ihn später benötigst.

Erstelle Unterverzeichnisse für die verschiedenen Komponenten:
- `users` – Benutzerdatenbank
- `database` – Gramps-Datenbankdatei(en)
- `media` – Mediendateien



## Schritt 2: Die Docker-Compose-App erstellen

1. Navigiere in der TrueNAS-Weboberfläche zu **Apps**
2. Klicke auf **Discover Apps**
3. Suche nach „Gramps Web“ und klicke darauf
4. Klicke auf „Installieren“

Dadurch gelangst du zur Konfigurationsseite der App.

## Schritt 3: Die App konfigurieren

### Gramps-Web-Konfiguration

- **Zeitzone:** Lege deine lokale Zeitzone fest (z. B. `Europe/Berlin`)
- **Redis-Passwort:** Lege ein Passwort für Redis fest. Dieses wird nur intern von der App verwendet.
- **Telemetrie deaktivieren:** Bitte lasse dieses Kontrollkästchen deaktiviert – siehe [hier für weitere Informationen](../telemetry/).
- **Geheimer Schlüssel:** Es ist entscheidend, dass du hier einen starken, eindeutigen Wert festlegst. Siehe [Serverkonfiguration](../configuration/#existing-configuration-settings) für Anweisungen zum Generieren eines zufälligen Schlüssels.
- **Zusätzliche Umgebungsvariablen:** Du musst alle zusätzlichen [Konfigurationsoptionen](../configuration/) als Umgebungsvariablen mit dem Präfix `GRAMPSWEB_` festlegen. Lies bitte die [Konfigurationsdokumentation](../configuration/) sorgfältig durch – beispielsweise ist es wichtig zu beachten, dass boolesche Werte bei Umgebungsvariablen als `true` oder `false` (alles kleingeschrieben) festgelegt werden müssen; dies ist eine häufige Fehlerquelle.

Setze **mindestens** `GRAMPSWEB_BASE_URL` auf die URL, unter der deine Gramps-Web-Instanz erreichbar sein wird – dies ist für den ordnungsgemäßen Betrieb erforderlich.

Du solltest in diesem Schritt eventuell auch die E-Mail-Konfiguration einrichten, die beispielsweise für das Zurücksetzen von Passwörtern benötigt wird. Die relevanten Umgebungsvariablen sind:

- `GRAMPSWEB_EMAIL_HOST`
- `GRAMPSWEB_EMAIL_HOST_USER`
- `GRAMPSWEB_EMAIL_HOST_PASSWORD`
- `GRAMPSWEB_DEFAULT_FROM_EMAIL`

Alle Konfigurationseinstellungen können später geändert werden, indem du in der TrueNAS-Apps-Oberfläche auf „Bearbeiten“ klickst.


### Speicherkonfiguration

- **Benutzerspeicher:** Wähle den Pfad zu dem zuvor erstellten Verzeichnis `users` aus.
- **Indexspeicher:** Du kannst die Standardeinstellung „ixVolume (Dataset created automatically by the system)“ beibehalten.
- **Speicher für den Vorschaubild-Cache:** Du kannst die Standardeinstellung „ixVolume (Dataset created automatically by the system)“ beibehalten.
- **Cache-Speicher:** Du kannst die Standardeinstellung „ixVolume (Dataset created automatically by the system)“ beibehalten.
- **Medienspeicher:** Wähle den Pfad zu dem zuvor erstellten Verzeichnis `media` aus.
- **Gramps-Datenbankspeicher:** Wähle den Pfad zu dem zuvor erstellten Verzeichnis `database` aus.

### Ressourcenkonfiguration

Wir empfehlen, mindestens 2 CPUs und 4096 MB RAM zuzuweisen, um einen reibungslosen Betrieb sicherzustellen.


## Schritt 4: Auf Gramps Web zugreifen

Sobald die App bereitgestellt ist, kannst du auf Gramps Web zugreifen, indem du in der TrueNAS-Apps-Oberfläche auf die Schaltfläche „Web UI“ klickst. Der Onboarding-Assistent „Willkommen bei Gramps Web“ sollte angezeigt werden.

Wenn du Benutzern den Zugriff auf deine Gramps-Web-Oberfläche ermöglichen möchtest, **setze die App nicht direkt dem Internet aus**, sondern fahre mit dem nächsten Schritt fort.


## Schritt 5: Einen Reverse Proxy einrichten

Um deine Gramps-Web-Instanz sicher für Benutzer erreichbar zu machen, wird empfohlen, einen Reverse Proxy einzurichten. Dadurch kannst du SSL/TLS-Zertifikate verwalten und den Zugriff kontrollieren.

Die einfachste Möglichkeit ist die Verwendung der offiziellen TrueNAS-App Nginx Proxy Manager. Suche in der TrueNAS-Apps-Oberfläche nach der App und installiere sie. Du kannst alle Einstellungen auf ihren Standardwerten belassen, wir empfehlen jedoch, eine zusätzliche Umgebungsvariable festzulegen: `DISABLE_IPV6` mit dem Wert `true`, um mögliche Probleme im Zusammenhang mit IPv6 zu vermeiden.

Öffne nach der Bereitstellung die Weboberfläche von Nginx Proxy Manager und erstelle einen neuen Proxy-Host mit den folgenden Einstellungen:

- Schema: `http`
- Weiterleitungs-Hostname / IP: der Hostname deines TrueNAS-Servers (z. B. `truenas`)
- Weiterleitungsport: der deiner Gramps-Web-App zugewiesene Port (überprüfe den genauen Port in der TrueNAS-Apps-Oberfläche)
- Aktiviere im Tab „SSL“ die Option „SSL erzwingen“
- Wähle unter „SSL-Zertifikate“ die Option „SSL-Zertifikat hinzufügen“ > „Let's Encrypt“, um ein neues Let's-Encrypt-Zertifikat für deine Domain zu erstellen.

Weitere Informationen zur Konfiguration deines Routers und zum Erhalten von SSL-Zertifikaten findest du in der [Dokumentation zu Nginx Proxy Manager](https://nginxproxymanager.com/guide/).
