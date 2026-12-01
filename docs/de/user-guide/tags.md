---
title: Etiketten
description: Wie du Etiketten in Gramps Web erstellst, sie auf Personen und andere Objekte anwendest und danach filterst.
---

Etiketten sind Bezeichnungen, die auf jedes Objekt in der Gramps-Datenbank angewendet werden können – Personen, Familien, Ereignisse, Orte, Quellen, Zitate, Repositorien, Notizen und Medien. Sie sind nützlich, um Objekte zu gruppieren und zu filtern. Etiketten werden in der Gramps-Familienstammdatenbank gespeichert und von allen Benutzern gemeinsam verwendet. Sie sind außerdem vollständig mit in Gramps Desktop erstellten Etiketten kompatibel.


## Etiketten verwalten

Etiketten werden im Abschnitt **Etiketten** der [Administrationseinstellungen](../../administration/settings/#tags) verwaltet, der nur Benutzern mit der Rolle „Eigentümer“ oder „Administrator“ zur Verfügung steht. Dort werden alle vorhandenen Etiketten angezeigt und du kannst:

- Mit der Schaltfläche **Neues Etikett** ein neues Etikett **erstellen**
- Mit dem Bearbeitungssymbol (Stift) ein Etikett **umbenennen**
- Mit der Farbauswahl die **Farbe eines Etiketts ändern**
- Mit dem Löschsymbol ein Etikett **löschen**

:::note
Beim Löschen eines Etiketts wird es von allen Objekten entfernt, auf die es angewendet wurde.
:::

## Etiketten auf Objekte anwenden

Etiketten können auf der Detailseite eines Objekts im Bearbeitungsmodus auf ein Objekt angewendet oder von einem Objekt entfernt werden. Um mehrere Objekte gleichzeitig mit einem Etikett zu versehen, wählst du sie in einer Liste aus und verwendest die Aktion **Etikett hinzufügen** oder **Etikett entfernen**. Siehe [Listen](../lists/#tags-and-privacy).

Etiketten werden in der Spalte **Etiketten** der Listen sowie in Suchergebnissen, Lesezeichen und im Verlauf angezeigt. Wenn eine Liste die Spalte nicht anzeigt, aktiviere sie in der Spaltenauswahl.

## Nach Etikett filtern

Alle [Objektlistenseiten](../lists/) (Personen, Familien, Ereignisse, Orte, Quellen, Zitate, Repositorien, Notizen, Medien) enthalten einen Etikettenfilter. Verwende ihn, um nur Objekte anzuzeigen, auf die ein bestimmtes Etikett angewendet wurde.

## Besondere Etiketten

Zwei Etiketten haben in Gramps Web eine besondere Bedeutung:

- **`Blog`** – jede mit `Blog` etikettierte Quelle wird als Blogbeitrag behandelt und in der Ansicht [Blog](../blog/) angezeigt
- **`ToDo`** – jede mit `ToDo` etikettierte Notiz wird als Rechercheaufgabe behandelt und in der Ansicht [Aufgaben](../tasks/) angezeigt

Diese Etiketten werden automatisch erstellt, wenn du die Blog- oder Aufgabenfunktionen zum ersten Mal verwendest. Das Umbenennen oder Löschen dieser Etiketten führt dazu, dass die entsprechende Funktion nicht mehr funktioniert.
