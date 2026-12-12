---
title: Den integrierten Blog verwenden
description: So schreibst und veröffentlichst du mit dem integrierten Blog von Gramps Web Geschichten über deine Familiengeschichte.
---

Der Blog dient dazu, Geschichten über deine Familienforschung zu präsentieren.

In der Gramps-Datenbank werden Blogbeiträge als Quellen mit einer angehängten Notiz dargestellt, die den Text des Blogs enthält, sowie optional mit Mediendateien für die Bilder des Blogbeitrags. Gramps Web behandelt jede Quelle mit dem Etikett `Blog` als Blogartikel.

## Einen Blogbeitrag hinzufügen

Am schnellsten schreibst du einen Beitrag über das spezielle Formular **Neuer Blogbeitrag** in Gramps Web. Öffne es entweder über die blaue Schaltfläche **+** auf der Blogseite oder über das Menü **Hinzufügen** (Plus-Symbol) in der oberen App-Leiste, indem du **Blogbeitrag** auswählst.

Das Formular enthält folgende Felder:

- **Titel** – der Titel des Beitrags (erforderlich)
- **Autor** – wer den Beitrag geschrieben hat
- **Datum** – das Datum des Beitrags, das seine Position im Blog bestimmt. Wenn du einen Beitrag später bearbeitest, wird es nicht geändert.
- **Inhalt** – ein Rich-Text-Editor für den Beitrag selbst
- **Medien** – ein oder mehrere Medienobjekte. Das erste wird zum Vorschaubild, das oberhalb des Textes angezeigt wird; alle werden darunter als Galerie angezeigt.
- **Etiketten** und eine **privat**-Schaltfläche wie bei jedem anderen Objekt

Beim Speichern des Formulars werden die zugrunde liegende Quelle, Notiz und das Etikett `Blog` für dich erstellt, wie [unten](#relation-between-blog-and-sources) beschrieben.

Um einen Beitrag zu bearbeiten oder zu löschen, öffne ihn im Bearbeitungsmodus. Beim Löschen eines Beitrags wird dessen Quelle gelöscht, die Notiz mit ihrem Text bleibt jedoch erhalten.

### Einen Beitrag manuell hinzufügen

Du kannst einen Beitrag auch erstellen, indem du die zugrunde liegenden Objekte selbst anlegst. Dies ist die einzige Möglichkeit, dies in Gramps Desktop zu tun ([synchronisiert](../../administration/sync/) mit Gramps Web), und die Schritte sind in beiden Anwendungen gleich:

- Füge eine neue Quelle hinzu. Der Titel der Quelle wird zum Titel deines Blogbeitrags, der Autor der Quelle zum Autor des Beitrags.
- Ordne die Quelle optional einem Repository zu, das deinem Gramps-Web-Blog entspricht.
- Füge der Quelle eine neue Notiz hinzu. Schreibe deinen Blogbeitrag und kopiere den Text in die Notiz.
- Füge deiner Quelle optional eine oder mehrere Mediendateien hinzu. Die erste Mediendatei wird als Vorschaubild des Beitrags verwendet und oberhalb des Textes angezeigt. Alle Mediendateien werden unterhalb des Textes als Galerie angezeigt.
- Füge der Quelle das Etikett `Blog` hinzu (erstelle es, falls es nicht existiert).
- Füge der Quelle optional ein Attribut `Date` mit dem Datum des Beitrags hinzu, zum Beispiel `2026-12-24`. Ohne dieses Attribut wird das Datum der letzten Änderung der Quelle verwendet.

## Beziehung zwischen Blog und Quellen

Da Blogbeiträge lediglich Quellen sind, erscheinen alle Blogartikel auch in der Quellenliste und werden bei Suchen als Quellen angezeigt. In der Quellenansicht gibt es eine Schaltfläche „im Blog anzeigen“, über die du zur Blogansicht für diesen Blogbeitrag gelangst. Die URL des Blogbeitrags enthält ebenfalls die Gramps-ID der zugehörigen Quelle. Ein Artikel unter `yourdomain.com/blog/S0123` entspricht daher der Quelle unter `yourdomain.com/source/S0123`.

Am Ende jedes Blogbeitrags gibt es eine Schaltfläche „Details“, über die du zur Quellenansicht gelangst.
