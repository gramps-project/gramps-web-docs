---
title: Gramps Web installieren / einrichten
description: 'So wählst du eine Möglichkeit aus, Gramps Web zu nutzen: durch die Registrierung für eine gehostete Instanz oder durch das Selbsthosting auf deiner eigenen Hardware oder in der Cloud.'
---

In diesem Abschnitt geht es um die Installation und Einrichtung von Gramps Web sowie um weitere Möglichkeiten für den Einstieg.

## Erste Schritte mit Gramps Web

Gramps Web ist eine Web-App, die auf einem Server ausgeführt und über den Webbrowser aufgerufen wird. Sie soll authentifizierten Benutzern über das Internet zugänglich gemacht werden.

Wenn du Gramps Web für deine genealogischen Forschungsdaten verwenden möchtest, musst du eine der folgenden Optionen auswählen:

| Option | Technische Einrichtung | Für wen geeignet |
|--------|------------------------|------------------|
| [Für eine gehostete Instanz registrieren](#sign-up-for-a-hosted-instance) | Keine | Alle, die sofort loslegen möchten, ohne einen Server zu betreiben |
| [Selbsthosting in der Cloud](#self-host-in-the-cloud) | Einige | Benutzer, die ihren eigenen Server möchten, aber nicht ihre eigene Hardware |
| [Selbsthosting auf der eigenen Hardware](#self-host-on-your-own-hardware) | Umfassend | Benutzer, die mit Docker vertraut sind und maximale Flexibilität und Kontrolle wünschen |

Alle Optionen verwenden dieselbe Open-Source-Software – es gibt keine kostenpflichtige Edition.

:::tip
Eines der Hauptprinzipien von Gramps Web besteht darin, dass du jederzeit die Kontrolle über deine eigenen Daten behältst. Daher ist die Migration von Daten von einer Instanz zu einer anderen einfach. Du musst dir keine Sorgen machen, nach der Auswahl einer der Optionen daran gebunden zu sein!
:::

## Für eine gehostete Instanz registrieren

Ein gehostetes Gramps Web ist der einfachste Weg, mit Gramps Web zu beginnen, da keine Installation oder Konfiguration erforderlich ist.
Der Anbieter betreibt den Server, installiert Updates und erstellt Backups; du benötigst lediglich einen Webbrowser.

Gehostete Gramps-Web-Instanzen werden von [Grampshub](https://www.grampshub.com) angeboten, einem kostenpflichtigen Hosting-Dienst von David Straub, dem Hauptentwickler von Gramps Web.
Grampshub finanziert Teile der Infrastruktur des Projekts und trägt zu seiner Entwicklung bei; siehe [Wie Grampshub Gramps Web unterstützt](https://www.grampshub.com/blog/en/2026/11/13/how-grampshub-supports-gramps-web.html).
Die Open-Source-Community von Gramps übernimmt keine Verantwortung für dessen Dienste.

Wenn du eine gehostete Option für Gramps Web verwendest, kannst du den Rest dieses Abschnitts überspringen und direkt zum Abschnitt [Administration](../../administration/admin/) wechseln.

## Selbsthosting in der Cloud

Die einfachste Möglichkeit, Gramps Web auf deinem eigenen Cloud-Server zu betreiben, ist ein vorinstalliertes Cloud-Image, beispielsweise unsere [DigitalOcean-1-Klick-App](../digital_ocean/).
Damit wird der Server für dich eingerichtet, aber du bist für Updates und Backups verantwortlich.

Alternativ kannst du einen beliebigen virtuellen Server mieten und Gramps Web mit Docker Compose installieren, wie unter [Mit Docker bereitstellen](../deployment/) beschrieben.

:::note
Gramps Web läuft auf einem eigenen Server und ist nicht mit gewöhnlichen „Shared-Hosting“-Angeboten für Websites kompatibel.
:::

## Selbsthosting auf der eigenen Hardware

Gramps Web läuft auf jedem Computer, auf dem Docker ausgeführt werden kann, einschließlich eines Raspberry Pi in deinem Keller, da wir auch Docker-Images für die ARM-Architektur bereitstellen.
Du installierst es mit Docker Compose und kümmerst dich selbst um Updates, Backups und die Erreichbarkeit über das Internet.

Siehe [Mit Docker bereitstellen](../deployment/) für Anweisungen zur Einrichtung.
