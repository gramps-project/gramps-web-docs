---
title: Arbeiten mit DNA-Übereinstimmungen
description: Wie du in Gramps Web autosomale DNA-Übereinstimmungsdaten eingibst, anzeigst und bearbeitest und wie du Beziehungsschätzungen mit deinem Stammbaum vergleichst.
---

DNA-Übereinstimmungen sind DNA-Segmente, die zwischen zwei Personen übereinstimmen. Sie werden anhand des Vorhandenseins von Markern, sogenannten SNPs (die Abkürzung für single nucleotide polymorphisms, ausgesprochen &ldquo;Schnips&rdquo;), identifiziert.

Um diese Daten zu erhalten, benötigst du Zugriff auf einen DNA-Test, der in eine Übereinstimmungsdatenbank hochgeladen wurde, in der DNA-Segment-Übereinstimmungsdaten angezeigt werden können (z. B. MyHeritage, Gedmatch, FamilytreeDNA). Gramps Web führt die Übereinstimmung nicht selbst durch, da es nur Zugriff auf die von dir hochgeladenen Daten hat.

## Eingeben von DNA-Übereinstimmungsdaten

Um DNA-Übereinstimmungsdaten einzugeben, benötigst du [Bearbeitungsberechtigungen](../../install_setup/users/), da die Daten als Notiz in der Gramps-Datenbank gespeichert werden. Die über das Hauptmenü erreichbare DNA-Ansicht bietet eine praktische Möglichkeit, diese Daten im richtigen Format einzugeben.

Um eine neue Übereinstimmung einzugeben, klicke unten rechts auf die Schaltfläche +. Wähle im daraufhin geöffneten Dialog die beiden Personen aus. Beachte, dass &ldquo;Erste Person&rdquo; und &ldquo;Zweite Person&rdquo; unterschiedlich behandelt werden: Die Übereinstimmung wird als Zuordnung von der ersten zur zweiten Person gespeichert. Nur die erste Person kann für die DNA-Übereinstimmungsansicht und den Chromosomen-Browser ausgewählt werden. Typischerweise ist die erste Person diejenige, auf deren DNA-Test du Zugriff hast, und die zweite Person ein entfernterer Verwandter.

Wenn sich die zweite Person nicht in der Datenbank befindet, musst du sie zuerst erstellen, indem du oben rechts in der Benutzeroberfläche die Schaltfläche &ldquo;Person erstellen&rdquo; verwendest. Nachdem du die Person erstellt hast, kannst du zur DNA-Übereinstimmungsansicht zurückkehren und die neu erstellte Person auswählen.

Füge anschließend die Rohdaten in das Textfeld ein. Die Daten sollten eine durch Kommas oder Tabulatoren getrennte Tabelle mit Übereinstimmungen sein, die typischerweise die Chromosomennummer, die Start- und Endposition der Übereinstimmung, die Anzahl der SNPs in der Übereinstimmung und die Länge der Übereinstimmung in Zentimorgan (cM) enthält. Du kannst auch eine Datei mit den Übereinstimmungsdaten per Drag-and-drop in das Textfeld ziehen.

Ein minimales Beispiel für eine solche Tabelle ist:

```csv
Chromosome,Start Location,End Location,Centimorgans,SNPs
6,6358001,18115715,19.6,7424
7,150135758,154205894,10.9,2816
```

Wenn das Format gültig ist, wird unterhalb des Textfelds eine Vorschau als Tabelle angezeigt. 

Klicke abschließend auf die Schaltfläche &ldquo;Speichern&rdquo;, um die Übereinstimmung in der Datenbank zu speichern.

## Anzeigen von DNA-Übereinstimmungsdaten

Die DNA-Übereinstimmungsansicht verfügt über ein Dropdown-Menü, in dem du jede Person in der Datenbank auswählen kannst, der eine DNA-Übereinstimmung zugeordnet ist. Nachdem du eine Person ausgewählt hast, werden ihre Übereinstimmungen in einer Tabelle aufgeführt: der Name der Übereinstimmung, ihre Beziehung zur ausgewählten Person, die Gesamtlänge der gemeinsamen DNA in Zentimorgan (cM), die Anzahl der gemeinsamen Segmente und die Länge des größten dieser Segmente.

Bei Übereinstimmungen, die bereits im Stammbaum eingeordnet sind, zeigt die Beziehungsspalte die im Stammbaum erfasste Beziehung an (automatisch anhand der Gramps-Datenbank bestimmt). Bei Übereinstimmungen, die im Stammbaum nicht mit der ausgewählten Person verwandt sind, wird die aus der gemeinsamen DNA geschätzte Beziehung mit dem Zeichen "≈" angezeigt.

Durch Klicken auf eine Übereinstimmung wird deren Seite geöffnet, mit einer Zusammenfassung der gemeinsamen DNA, der [Beziehungsschätzung](#relationship-estimate), einem Diagramm der Beziehung im Stammbaum und der Liste der Segmente. Jedes Segment zeigt an, ob es auf der väterlichen oder mütterlichen Seite liegt. Die Seite kann entweder manuell eingegeben werden (indem in einer Spalte namens `Side` in den Rohdaten ein `P` für väterlich oder `M` für mütterlich angegeben wird) oder automatisch anhand des jüngsten gemeinsamen Vorfahren bestimmt werden. Über die Download-Schaltfläche neben den Segmenten werden diese als CSV-Datei in dem vom Übereinstimmungsdialog akzeptierten Format gespeichert.

## Beziehungsschätzung

Gemeinsame DNA ist kein Beweis für eine bestimmte Beziehung: Die Menge an DNA, die zwei Verwandte gemeinsam haben, variiert stark, und verschiedene Beziehungen überschneiden sich. Gramps Web zeigt daher eine Reihe möglicher Beziehungen mit ihren Wahrscheinlichkeiten an, die anhand der Anzahl und Länge der gemeinsamen Segmente berechnet werden (erfordert Gramps Web API 3.26 oder neuer).

Beziehungen werden nach ihrem *Grad* gruppiert:

- **Elternteil oder Kind** und **Vollgeschwister** werden jeweils einzeln angezeigt.
- **Verwandter des 2. Grades** umfasst Halbgeschwister, Großeltern und Enkelkinder sowie Tanten, Onkel, Nichten und Neffen.
- **Verwandter des 3. Grades** umfasst Cousins ersten Grades, Urgroßeltern, Großtanten und Großonkel sowie Halbgeschwister der Eltern.
- Jeder weitere Grad entspricht ungefähr einer zusätzlichen Generation Abstand, z. B. haben Cousins ersten Grades mit einmaliger Entfernung den Grad 4 und Cousins zweiten Grades den Grad 5. Grad 9 und höher werden als "9+" zusammengefasst.

Beziehungen desselben Grades weisen im Durchschnitt ungefähr dieselbe DNA-Menge auf, daher kann die DNA allein sie nicht voneinander unterscheiden. Nutze das Alter der Personen, um zwischen ihnen zu entscheiden – ein 30-jähriger Verwandter 2. Grades eines 60-Jährigen ist wahrscheinlich eher eine Nichte als ein Großelternteil.

Die Schätzung ist bei nahen Verwandten am zuverlässigsten. Bei entfernten Beziehungen teilen die Übereinstimmungen nur wenige Segmente, und die Wahrscheinlichkeiten verteilen sich auf mehrere Grade.

### Abgleich des Stammbaums mit der DNA

Wenn die Übereinstimmung im Stammbaum eingeordnet ist, überprüft Gramps Web, ob die gemeinsame DNA zur dort erfassten Beziehung passt. Wenn die DNA für diese Beziehung sehr unwahrscheinlich ist, wird in der Übereinstimmungstabelle ein Warnsymbol und auf der Übereinstimmungsseite ein Warnhinweis angezeigt. Die Zahl in Klammern, z. B. "1 : 500", vergleicht, wie wahrscheinlich die DNA für die erfasste Beziehung ist, mit der Wahrscheinlichkeit für die wahrscheinlichste Beziehung.

Eine Warnung ist ein Grund für eine genauere Prüfung, aber kein Beweis für einen Fehler. Häufige Ursachen sind:

- ein Fehler im Stammbaum, z. B. ein falscher Elternteil,
- eine falsch zugeordnete Abstammung, z. B. eine unbekannte Adoption oder ein anderer biologischer Vater,
- unvollständige Übereinstimmungsdaten, z. B. wenn nur Segmente oberhalb eines hohen Schwellenwerts vom Testdienst kopiert wurden,
- Beziehungen über mehr als eine Linie, z. B. Personen, die sowohl über ihre Mutter als auch über ihren Vater verwandt sind ("Ahnenverlust"), wodurch sie mehr DNA teilen als erwartet.

Beziehungen, die nicht durch Geburt entstanden sind, beispielsweise durch eine Adoption, werden nicht überprüft.

## Bearbeiten einer Übereinstimmung

Um eine Übereinstimmung zu bearbeiten, öffne ihre Seite und klicke auf die Bearbeitungsschaltfläche oder drücke `e`. Beachte, dass du die Rohdaten ändern kannst, nicht jedoch die der Übereinstimmung zugeordneten Personen – wenn du die Personen ändern möchtest, musst du die Übereinstimmung löschen und eine neue erstellen.

## Private Übereinstimmungen

Die Dialoge zum Hinzufügen und Bearbeiten einer Übereinstimmung enthalten einen Schalter **Privat**. Eine private Übereinstimmung einschließlich ihrer Segmente wird vor Benutzern verborgen, die keine privaten Datensätze anzeigen können. Private Übereinstimmungen sind für alle anderen mit einem Schloss gekennzeichnet. Weitere Informationen zum Datenschutz findest du unter [Private Datensätze](../privacy/).

## Arbeiten mit Übereinstimmungsdaten in Gramps Desktop

Die DNA-Übereinstimmungsdaten werden als Notiz in der Gramps-Datenbank gespeichert. Das Format ist mit dem für Gramps Desktop verfügbaren
[DNA Segment Map Addon](https://gramps-project.org/wiki/index.php/Addon:DNASegmentMapGramplet)
kompatibel. Die Wiki-Seite enthält weitere Informationen dazu, wie du die Daten erhältst, sie interpretierst und in Gramps eingibst.

:::note
Gramps Web API v2.8.0 führte einige Änderungen ein, um einen größeren Bereich von DNA-Übereinstimmungsrohdaten zu akzeptieren, der im Gramps-Desktop-Addon noch nicht verfügbar ist. Das Gramps-Desktop-Addon wird in Zukunft aktualisiert, um ebenfalls dieselben Formate zu unterstützen.
:::
