---
title: Plugins
description: Wie Baum-Besitzer Gramps-Web-Plugins installieren, aktualisieren und entfernen und warum jeder Benutzer sie aktivieren muss.
---

Plugins erweitern Gramps Web um zusätzliche Funktionen. Die [Liste der Plugins](../../plugins/) zeigt, was verfügbar ist. Baum-Besitzer installieren sie für ihren Baum unter **Einstellungen > Plugins**.

:::note[Plugins werden in den Einstellungen nicht angezeigt]
Der Betreiber deines Servers hat möglicherweise [Plugins deaktiviert](../../install_setup/frontend-config/#plugins). Bis Gramps Web 26.12.1 sind sie deaktiviert, sofern `pluginsEnabled` nicht auf `true` gesetzt ist.
:::

## Vor der Installation eines Plugins

Ein Plugin wird mit den Berechtigungen der Person ausgeführt, die es verwendet: Es kann alles lesen, ändern und löschen, wozu diese Person berechtigt ist, einschließlich privater Datensätze.

Plugins sind Software von Drittanbietern, die unabhängig von Gramps Web entwickelt wird. Ein Maintainer von Gramps Web überprüft ein Plugin, bevor es erstmals aufgeführt wird, aber nicht jede neue Version. Installiere nur Plugins, denen du vertraust; ihr Quellcode ist in der Liste verlinkt.

## Jeder Benutzer aktiviert Plugins

Durch die Installation eines Plugins wird es für alle Benutzer des Baums verfügbar, aber es wird nur für Benutzer ausgeführt, die ihm zustimmen. Du stimmst durch die Installation zu; alle anderen müssen unter **Einstellungen > Plugins** **Laden** aktivieren.

Diese Auswahl gilt für einen Browser und muss daher auf einem anderen Gerät erneut getroffen werden. Sie gilt außerdem für eine Version: Nach einem Update, das den Code des Plugins ändert, müssen Benutzer **Laden** erneut aktivieren.

Um die Seiten eines Plugins für alle zum Hauptmenü hinzuzufügen, aktiviere **Im Menü anzeigen**. Benutzer, die das Plugin nicht laden, sehen sie nicht.

## Aktualisierungen

Neue Versionen werden nie automatisch installiert. Wenn eine verfügbar ist, erscheinen neben dem installierten Plugin eine Schaltfläche **Aktualisieren** und die Versionshinweise.

Wenn sich eine Version als schädlich erweist, können die Maintainer sie zurückziehen. Gramps Web lädt sie dann nicht mehr und zeigt stattdessen den Grund an.

## Wenn ein Plugin nicht geladen wird

- **Gramps Web wird nicht über HTTPS bereitgestellt.** Browser stellen die Funktion, die den Code eines Plugins überprüft, nur auf HTTPS-Seiten und unter `localhost` bereit. Daher werden Plugins unter einer Adresse wie `http://192.168.1.10:5055` nicht geladen. Siehe [Docker mit Let's Encrypt](../../install_setup/lets_encrypt/), um HTTPS einzurichten.
- **Du bist als Administrator angemeldet.** Plugins werden nie mit der Rolle „Admin“ ausgeführt, die Zugriff auf alle Bäume auf dem Server hat. Administratoren können sie installieren, benötigen aber ein Konto mit der Rolle „Owner“ oder einer niedrigeren Rolle, um sie zu verwenden.
- **Der Server sendet eine Content Security Policy.** Sie muss [Plugins zulassen](../../install_setup/frontend-config/#plugins).
