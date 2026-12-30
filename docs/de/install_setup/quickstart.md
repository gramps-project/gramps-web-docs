---
title: Lokal ausprobieren
description: So kannst du Gramps Web mit einem einzigen Docker-Befehl auf deinem eigenen Computer ausprobieren.
---

Um Gramps Web auf deinem lokalen Computer (Linux, Mac oder Windows) auszuprobieren, ohne deine Gramps-Desktop-Installation zu beeinträchtigen, kannst du Docker mit dem folgenden Befehl verwenden:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

Dadurch wird eine neue, leere Gramps-Web-Instanz unter [http://localhost:5055](http://localhost:5055) zugänglich, wo du einen Administrationsbenutzer erstellen und eine Gramps-XML-Datei importieren kannst.

:::note
Diese einfache Einrichtung ist nur zum Ausprobieren von Gramps Web gedacht und wird für den Produktionseinsatz nicht unterstützt.
Da das Ausführen langer Aufgaben in einem separaten Prozess nicht möglich ist, kann der Import einer großen Gramps-XML-Datei aufgrund eines Zeitüberschreitungsfehlers im Assistenten für die erstmalige Ausführung fehlschlagen.
:::

Um Mediendateien von deinem Computer zu verwenden, kannst du den Gramps-Medienordner mit dem folgenden Befehl in den Container einbinden:

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

Beachte, dass die Änderungen, die du an der Datenbank vornimmst, beim Neustart des Containers nicht erhalten bleiben. Um Gramps Web richtig einzurichten, lies weiter über die [Bereitstellung](../deployment/).
