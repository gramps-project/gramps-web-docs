---
title: Mediendateien importieren
description: So lädst du die Mediendateien eines importierten Stammbaums als ZIP-Datei in Gramps Web hoch und so werden Dateien Medienobjekten zugeordnet.
---

Wenn du [einen Stammbaum importiert hast](../import/) und die zugehörigen Mediendateien hochladen möchtest, verwende **Mediendateien importieren** auf der [Importseite](../import/) unterhalb des Stammbaumimports. Es wird eine ZIP-Datei erwartet, die die fehlenden Mediendateien enthält. Der Upload ist erst möglich, wenn der Stammbaum Medienobjekte enthält, da die Dateien vorhandenen Medienobjekten zugeordnet werden – eine Stammbaumdatei verweist lediglich auf ihre Mediendateien. Importiere sie daher zuerst.

Dateien werden auf eine von zwei Arten den Medienobjekten in deinem Stammbaum zugeordnet:

- **Nach Prüfsumme.** Für Medienobjekte, die eine Prüfsumme besitzen – wie es bei aus Gramps Desktop importierten Stammbäumen der Fall ist –, wird die Datei mit der passenden Prüfsumme verwendet, unabhängig von ihrem Namen oder der Ordnerstruktur in der ZIP-Datei. Dies funktioniert nur, wenn die Prüfsummen in der Gramps-Datenbank korrekt sind. Das Ausführen des Prüf- und Reparaturwerkzeugs stellt dies sicher.
- **Nach Pfad oder Dateiname.** Medienobjekte ohne Prüfsumme – wie es typischerweise nach einem GEDCOM-Import der Fall ist – werden anhand des im Medienobjekt gespeicherten relativen Pfads zugeordnet. Wenn keine Datei in der ZIP-Datei diesen Pfad besitzt, erfolgt die Zuordnung allein anhand des Dateinamens, wobei Groß- und Kleinschreibung ignoriert wird (seit Gramps Web API 3.26). Dies funktioniert auch bei absoluten Pfaden aus anderen Programmen, etwa `C:\Users\...\Family\grandpa.jpg`, sodass du einfach alle Dateien in die ZIP-Datei legen kannst. Ein Dateiname wird nur verwendet, wenn er sowohl in der ZIP-Datei als auch unter den Medienobjekten, denen noch keine Datei zugeordnet ist, eindeutig ist.

Nach dem Upload wird angezeigt, für wie viele Medienobjekte eine Datei gefunden wurde. Außerdem werden diejenigen aufgelistet, für die die ZIP-Datei keine Datei enthielt, zusammen mit ihrer Gramps-ID und dem gespeicherten Pfad. Verwende diese Liste, um die fehlenden Dateien zu finden, und lade anschließend eine weitere ZIP-Datei hoch, die nur diese Dateien enthält – Dateien, die sich bereits auf dem Server befinden, sind davon nicht betroffen.

Wenn mehrere Medienobjekte in verschiedenen Ordnern denselben Dateinamen haben, funktioniert die Zuordnung anhand des Dateinamens für sie nicht. Stelle entweder die Ordnerstruktur anhand der gespeicherten Pfade in der ZIP-Datei wieder her oder importiere zunächst alles in Gramps Desktop. Dort gibt es mehr Möglichkeiten, vorhandene Mediendateien einem importierten Stammbaum zuzuordnen. Wechsle anschließend wie unter [Von Gramps Desktop kommend](../import/#coming-from-gramps-desktop) beschrieben zu Gramps Web.

## Status der Mediendateien

Der Abschnitt **Daten** der [Administrationseinstellungen](../settings/) zeigt:

- Die Gesamtzahl der Medienobjekte im Stammbaum und ob bei einem davon eine Prüfsumme fehlt
- Die Anzahl der Medienobjekte, deren zugehörige Datei auf dem Server fehlt

Ein grünes Häkchen zeigt an, dass alles in Ordnung ist. Wenn Probleme festgestellt werden, werden Links zu den betroffenen Objekten angezeigt. Fehlende Prüfsummen treten typischerweise auf, wenn Daten aus einem Format wie GEDCOM importiert wurden, das Medienverweise, aber nicht die eigentlichen Dateien enthält. Die fehlenden Dateien können wie oben beschrieben hochgeladen werden.
