---
title: Suchen
description: So findest du Personen, Orte, Quellen und andere Datensätze mit der Volltextsuche von Gramps Web und der Suchsyntax.
---

Die Suchseite ist durch Klicken auf das Lupensymbol in der oberen App-Leiste oder durch Drücken der Taste `s` [Tastenkürzel](../shortcuts/) erreichbar.

## Volltextsuche

Gib eine Suchanfrage in das Suchfeld ein. Die Ergebnisse werden ab dem zweiten Zeichen während der Eingabe angezeigt. Drücke die Eingabetaste, um nach einem einzelnen Zeichen zu suchen. Gramps Web durchsucht alle Objekttypen – Personen, Familien, Ereignisse, Orte, Quellen, Zitate, Aufbewahrungsorte, Notizen und Medien – und gibt passende Ergebnisse nach Relevanz sortiert zurück. Um die Suche zu löschen, klicke auf die Löschen-Schaltfläche im Feld oder drücke die Escape-Taste.

Jedes Ergebnis zeigt den Objekttyp, seinen Namen und einige Details an, zum Beispiel die Geburt und den Tod einer Person, die Eheschließung einer Familie, den Autor einer Quelle oder die erste Zeile einer Notiz. Klicke auf ein beliebiges Ergebnis, um die entsprechende Detailseite zu öffnen.

## Suchsyntax

- **Alle Wörter müssen übereinstimmen.** `Müller Berlin` findet Objekte, die beide Wörter enthalten.
- **`or`** findet Objekte, die eines der beiden Wörter enthalten, z. B. `Meyer or Maier`. Zwischen Wörtern kann auch `and` eingegeben werden, aber das macht keinen Unterschied.
- `or` gilt für die direkt danebenstehenden Wörter: `Meyer or Maier Berlin` bedeutet „(Meyer oder Maier) und Berlin“. Klammern werden nicht unterstützt.
- **Anführungszeichen** stimmen mit einer Wortgruppe überein, also Wörtern in dieser Reihenfolge: `"Johann Georg"`.
- **Platzhalter:** Ein nachgestelltes `*` stimmt mit jedem Ende überein, z. B. stimmt `Mey*` mit „Meyer“, „Meyers“, „Meyerhofer“ usw. überein. Das funktioniert auch für Wortgruppen: `"Johann Georg"*`.
- **Das letzte Wort wird vervollständigt.** Wenn die Suchanfrage mit einem Buchstaben oder einer Ziffer endet, wird so gesucht, als würde sie mit `*` enden. Daher findet `Anna Smi` bereits „Anna Smith“. Um exakt nach dem letzten Wort zu suchen, beende die Suchanfrage mit einem Leerzeichen oder setze das Wort in Anführungszeichen. Dasselbe gilt für die Suchfelder der Objektauswahl und die [Karte](../map/#search).
- `or` und `and` werden unabhängig von der Groß- und Kleinschreibung erkannt. Um nach einem dieser Wörter selbst zu suchen, setze es in Anführungszeichen.
- Wörter können nicht ausgeschlossen werden; es gibt kein „not“.

## Was die Suche findet

- Akzente müssen nicht übereinstimmen: „Müller“ findet auch „Muller“, und „muller“ findet „Müller“.
- Familien und Ereignisse werden auch anhand der Namen ihrer Personen gefunden, z. B. findet „Müller“ die Familien und Ereignisse aller Personen namens Müller. Diese Ergebnisse werden unter direkten Übereinstimmungen eingestuft.
- Standardtypen werden anhand ihrer Namen in der Sprache deiner Benutzeroberfläche gefunden, z. B. findet „Taufe“ Taufen in der deutschen Benutzeroberfläche.
- Unterstriche trennen Wörter. Daher findet „microfilm“ eine Mediendatei mit dem Namen `scanned_microfilm.png`.
- Benutzer, die private Datensätze nicht anzeigen können, finden Objekte nicht anhand privater Informationen, z. B. eine Familie anhand des Namens eines privaten Mitglieds.

## Filtern nach Objekttyp

Unterhalb des Suchfelds kannst du mit Umschaltflächen für jeden Objekttyp (Personen, Familien, Ereignisse, Orte, …) die Ergebnisse auf einen oder mehrere bestimmte Typen eingrenzen. Standardmäßig werden alle Typen durchsucht. Wenn du eine oder mehrere Umschaltflächen aktivierst, werden die Ergebnisse auf diese Typen beschränkt.
