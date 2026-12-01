---
title: Gramps Web installieren / einrichten
description: 'So wählst du eine Möglichkeit aus, Gramps Web zu beziehen: Self-Hosting auf deiner eigenen Hardware oder in der Cloud oder die Anmeldung für eine gehostete Instanz.'
---

In diesem Abschnitt geht es um die Installation und Einrichtung von Gramps Web sowie um weitere Möglichkeiten, um zu beginnen.

## Mit Gramps Web beginnen

Gramps Web ist eine Web-App, die auf einem Server ausgeführt und über den Webbrowser aufgerufen wird. Sie ist dafür vorgesehen, authentifizierten Benutzern über das Internet zugänglich gemacht zu werden.

Wenn du Gramps Web für deine genealogischen Forschungsdaten verwenden möchtest, musst du eine der folgenden Möglichkeiten auswählen:

1. Self-Hosting auf deiner eigenen Hardware
2. Self-Hosting in der Cloud
3. Für eine gehostete Instanz anmelden

Während die erste Möglichkeit maximale Flexibilität und Kontrolle bietet, kann sie auch technisch anspruchsvoll sein.

:::tip
Eines der Hauptprinzipien von Gramps Web besteht darin, dass du jederzeit die Kontrolle über deine eigenen Daten behältst. Daher ist die Migration von Daten von einer Instanz zu einer anderen einfach. Keine Sorge, dass du nach der Auswahl einer der Möglichkeiten daran gebunden bist!
:::

## Self-Hosting auf deiner eigenen Hardware

Die bequemste Möglichkeit, Gramps Web selbst zu hosten, ist Docker Compose. Wir stellen auch Docker-Images für die ARM-Architektur bereit, sodass du Gramps Web auf einem Raspberry Pi in deinem Keller ausführen kannst.

Eine Anleitung zur Einrichtung findest du unter [Mit Docker bereitstellen](../deployment/).


## Self-Hosting in der Cloud

Die Installation von Gramps Web kann anspruchsvoller sein als bei anderen einfachen Webanwendungen und ist nicht mit gewöhnlichen Anbietern von „Shared Hosting“ kompatibel. Du kannst dich für einen virtuellen Server anmelden und Gramps Web [manuell](../deployment/) installieren.

Eine einfachere Möglichkeit ist die Verwendung eines vorinstallierten Cloud-Images. Ein Beispiel ist unsere [DigitalOcean-1-Klick-App](../digital_ocean/).

## Für eine gehostete Instanz anmelden

Ein gehostetes Gramps Web ist der einfachste Weg, mit Gramps Web zu beginnen, da keine Installation oder Konfiguration erforderlich ist.

Hier ist eine Liste dedizierter Hosting-Anbieter für Gramps Web (die Open-Source-Community von Gramps übernimmt keine Verantwortung für deren Dienste):

- Grampshub ([www.grampshub.com](https://www.grampshub.com)), angeboten von einem der Hauptbeitragenden von Gramps Web

Wenn du eine gehostete Option für Gramps Web verwendest, kannst du den Rest dieses Abschnitts überspringen und direkt zum Abschnitt [Administration](../../administration/admin/) wechseln.
