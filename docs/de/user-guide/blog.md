---
title: Den integrierten Blog verwenden
description: So schreibst und veröffentlichst du mit dem integrierten Blog von Gramps Web Geschichten über deine Familiengeschichte.
---

Der Blog dient dazu, Geschichten über deine genealogische Forschung zu präsentieren.

In der Gramps-Datenbank werden Blogbeiträge als Quellen mit einer angehängten Notiz dargestellt, die den Text des Blogs enthält, sowie optional mit Mediendateien für die Bilder des Blogbeitrags. Gramps Web behandelt jede Quelle mit dem Etikett `Blog` als Blogartikel.

## Einen Blogbeitrag hinzufügen

Am schnellsten schreibst du einen Beitrag über das spezielle Formular **Neuer Blogbeitrag** in Gramps Web. Öffne es entweder über die blaue Schaltfläche **+** auf der Blogseite oder über das Menü **Hinzufügen** (Plus-Symbol) in der oberen App-Leiste, indem du **Blogbeitrag** auswählst.

Das Formular enthält folgende Felder:

- **Titel** – der Titel des Beitrags (erforderlich)
- **Autor** – wer ihn geschrieben hat
- **Inhalt** – ein Rich-Text-Editor für den Beitrag selbst
- **Medien** – ein oder mehrere Medienobjekte. Das erste wird zum Vorschaubild, das über dem Text angezeigt wird; alle werden darunter als Galerie angezeigt.
- **Etiketten** und ein Schalter **privat**, wie bei jedem anderen Objekt

Beim Speichern des Formulars werden die zugrunde liegende Quelle, die Notiz und das Etikett `Blog` für dich erstellt, wie [unten](#relation-between-blog-and-sources) beschrieben.

### Einen Beitrag manuell hinzufügen

Du kannst einen Beitrag auch erstellen, indem du die zugrunde liegenden Objekte selbst anlegst. Dies ist die einzige Möglichkeit, dies in Gramps Desktop zu tun ([synchronisiert](../../administration/sync/) mit Gramps Web), und die Schritte sind in beiden Anwendungen gleich:

- Füge eine neue Quelle hinzu. Der Titel der Quelle ist der Titel deines Blogbeitrags, der Autor der Quelle ist der Autor des Beitrags.
- Verknüpfe die Quelle optional mit einem Archiv, das deinem Gramps-Web-Blog entspricht.
- Füge der Quelle eine neue Notiz hinzu. Schreibe deinen Blogbeitrag und kopiere den Text in die Notiz.
- Füge deiner Quelle optional eine oder mehrere Mediendateien hinzu. Die erste Mediendatei wird als Vorschaubild des Beitrags verwendet und über dem Text angezeigt. Alle Mediendateien werden unter dem Text als Galerie angezeigt.
- Füge der Quelle das Etikett `Blog` hinzu (erstelle es, falls es nicht existiert).

## Beziehung zwischen Blog und Quellen

Da Blogbeiträge lediglich Quellen sind, erscheinen alle Blogartikel auch in der Quellenliste und werden bei Suchen als Quellen angezeigt. In der Quellenansicht gibt es eine Schaltfläche „im Blog anzeigen“, die dich zur Blogansicht für diesen Blogbeitrag führt. Die URL des Blogbeitrags enthält ebenfalls die Gramps-ID der entsprechenden Quelle, sodass ein Artikel unter `yourdomain.com/blog/S0123` der Quelle unter `yourdomain.com/source/S0123` entspricht.

Am Ende jedes Blogbeitrags gibt es eine Schaltfläche „Details“, die dich zur Quellenansicht führt.
