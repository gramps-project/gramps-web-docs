---
title: Plugins
description: Wie Baumverantwortliche Gramps-Web-Plugins installieren, aktualisieren und entfernen und warum jeder Benutzer sie aktivieren muss.
---

Plugins erweitern Gramps Web um zusätzliche Funktionen. Die [Liste der Plugins](../../plugins/) zeigt, was verfügbar ist. Baumverantwortliche installieren sie für ihren Stammbaum unter **Einstellungen > Plugins**.

:::note[Plugins müssen auf dem Server aktiviert sein]
Plugins sind standardmäßig deaktiviert. Wenn du **Plugins** in den Einstellungen nicht siehst, muss die für deinen Server zuständige Person zuerst [`pluginsEnabled`](../../install_setup/frontend-config/#plugins) festlegen. Dafür ist Gramps Web 26.12.0 oder höher erforderlich.
:::

## Bevor du ein Plugin installierst

Ein Plugin wird mit den Berechtigungen der Person ausgeführt, die es verwendet: Es kann alles lesen, ändern und löschen, wozu diese Person berechtigt ist, einschließlich privater Datensätze.

Plugins sind Software von Drittanbietern, die unabhängig von Gramps Web entwickelt wird. Eine für Gramps Web zuständige Person überprüft ein Plugin, bevor es erstmals aufgelistet wird, aber nicht jede neue Version. Installiere nur Plugins, denen du vertraust; ihr Quellcode ist in der Liste verlinkt.

## Jeder Benutzer aktiviert Plugins

Durch die Installation eines Plugins wird es für alle Personen im Stammbaum verfügbar, aber es wird nur für Benutzer ausgeführt, die ihm zustimmen. Du stimmst zu, indem du es installierst; alle anderen müssen **Laden** unter **Einstellungen > Plugins** aktivieren.

Diese Auswahl gilt für einen Browser und muss daher auf einem anderen Gerät erneut getroffen werden. Sie gilt außerdem für eine Version: Nach einer Aktualisierung, durch die sich der Code des Plugins ändert, müssen Benutzer **Laden** erneut aktivieren.

Um die Seiten eines Plugins für alle zum Hauptmenü hinzuzufügen, aktiviere **Im Menü anzeigen**. Benutzer, die das Plugin nicht laden, sehen diese Seiten nicht.

## Aktualisierungen

Neue Versionen werden nie automatisch installiert. Sobald eine neue Version verfügbar ist, werden neben dem installierten Plugin eine Schaltfläche **Aktualisieren** und die Versionshinweise angezeigt.

Wenn sich eine Version als schädlich herausstellt, können die Maintainer sie zurückziehen. Gramps Web lädt sie dann nicht mehr und zeigt stattdessen den Grund an.

## Wenn ein Plugin nicht geladen wird

- **Gramps Web wird nicht über HTTPS bereitgestellt.** Browser stellen die Funktion, die den Code eines Plugins überprüft, nur auf HTTPS-Seiten und unter `localhost` bereit. Daher werden Plugins unter einer Adresse wie `http://192.168.1.10:5055` nicht geladen. Unter [Docker mit Let's Encrypt](../../install_setup/lets_encrypt/) findest du eine Möglichkeit, HTTPS einzurichten.
- **Du bist als Administrator angemeldet.** Plugins werden nie mit der Rolle „Admin“ ausgeführt, die Zugriff auf alle Stammbäume auf dem Server hat. Administratoren können sie installieren, benötigen aber ein Konto mit der Rolle „Eigentümer“ oder einer niedrigeren Rolle, um sie zu verwenden.
- **Der Server sendet eine Content Security Policy.** Sie muss [Plugins erlauben](../../install_setup/frontend-config/#plugins).
