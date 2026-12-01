---
title: Daten prüfen und verifizieren
description: So findest und behebst du Datenbankfehler und unplausible Daten in einem Stammbaum mit den Werkzeugen „Datenbank prüfen und reparieren“ und „Daten überprüfen“.
---

Der Abschnitt **Stammbaumverarbeitung** in den [Administrationseinstellungen](../settings/) enthält zwei Werkzeuge, die den Stammbaum prüfen: eines auf technische Probleme in der Datenbank und eines auf unplausible Daten.

## Datenbank prüfen und reparieren

Dieses Werkzeug prüft die Gramps-Datenbank auf interne Inkonsistenzen und behebt diejenigen, die behoben werden können – analog zum [Werkzeug „Datenbank prüfen und reparieren“](https://www.gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Tools#Check_and_Repair_Database) in Gramps Desktop.

Klicke auf **Prüfen und reparieren** und warte, bis die Fortschrittsanzeige abgeschlossen ist. Das Ergebnis wird unterhalb der Schaltfläche angezeigt:

- Wenn keine Fehler gefunden wurden, wird eine Bestätigungsmeldung angezeigt.
- Wenn Fehler gefunden wurden, wird eine Zusammenfassung der angewendeten Reparaturen angezeigt.

Führe dieses Werkzeug aus, wenn unerwartete Fehler oder ein unerwartetes Verhalten auftreten, die durch Inkonsistenzen in der Datenbank verursacht sein könnten, beispielsweise fehlende Beziehungen zwischen Objekten.

## Daten überprüfen

Während [Datenbank prüfen und reparieren](#check-and-repair-database) nach *technischen* Inkonsistenzen sucht, sucht dieses Werkzeug nach *unplausiblen* Daten – analog zum [Werkzeug „Daten überprüfen“](https://gramps-project.org/wiki/index.php/Gramps_5.0_Wiki_Manual_-_Tools#Verify_the_Data) in Gramps Desktop. Es meldet Dinge, die nicht unmöglich, aber so unwahrscheinlich sind, dass sie einer genaueren Prüfung wert sind, beispielsweise eine 12-jährige Mutter oder eine Person, die 130 Jahre alt wurde.

Unter **Optionen** kannst du die Schwellenwerte anpassen, die von den Tests verwendet werden – maximales Alter, Mindest- und Höchstalter für die Heirat oder das Bekommen von Kindern, maximale Anzahl von Kindern und so weiter – sowie festlegen, ob fehlende oder ungenaue Datumsangaben geschätzt und ungültige Datumsangaben wie der 31. Februar gemeldet werden sollen. Die von dir geänderten Optionen werden für den nächsten Durchlauf in deinem Browser gespeichert; **Zurücksetzen** stellt die Standardwerte wieder her.

Klicke zum Starten auf **Daten überprüfen**. Die Prüfung wird als Hintergrundaufgabe ausgeführt, und die Ergebnisse werden anschließend unter **Ergebnisse der Datenüberprüfung** aufgelistet. Dieses Werkzeug ändert nichts: Es meldet nur, was es findet.

:::note
Ein Ergebnis ist kein Beweis für einen Fehler. Es kommen sowohl lange Lebenszeiten als auch große Altersunterschiede vor. Betrachte die Ergebnisse daher als Liste von Dingen, die überprüft werden sollten, und nicht als Liste von Dingen, die korrigiert werden müssen.
:::
