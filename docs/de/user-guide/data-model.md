---
title: Wie Gramps Daten organisiert
description: Wie Gramps und Gramps Web einen Stammbaum als verknüpfte Personen, Familien, Ereignisse, Orte und Quellen organisieren und wie Datumsangaben eingegeben werden.
---

Gramps Web speichert einen Stammbaum nicht als Diagramm, sondern als separate Objekte – Personen, Familien, Ereignisse, Orte, Quellen und so weiter –, die miteinander verknüpft sind. Sobald du weißt, wie diese Objekte zusammenpassen, wird die Dateneingabe vorhersehbar: Alles, womit du eine Verknüpfung herstellen möchtest, muss zuerst vorhanden sein.

Gramps Web verwendet dasselbe Datenmodell wie Gramps Desktop, daher gilt alles auf dieser Seite für beide.

## Die Bausteine

| Objekt | Wofür es steht | Beispiele |
|---|---|---|
| Person | Eine Einzelperson | Du, deine Großmutter |
| Familie | Ein Paar, dessen Kinder oder beides | Deine Eltern und ihre Kinder |
| Ereignis | Etwas, das geschehen ist, mit Datum und Ort | Geburt, Heirat, Volkszählung, Auswanderung |
| Ort | Ein geografischer Standort | Ein Dorf, eine Gemeinde, ein Land |
| Quelle | Ein Dokument oder eine Informationssammlung | Ein Kirchenbuch, eine Volkszählung, ein Buch |
| Zitat | Ein bestimmter Verweis innerhalb einer Quelle | Seite 12, Eintrag 3 des Kirchenbuchs |
| Aufbewahrungsort | Wo eine Quelle aufbewahrt wird | Ein Archiv, eine Bibliothek, eine Website |
| Notiz | Freier Text | Eine Transkription, Forschungsnotizen |
| Medienobjekt | Eine Datei | Ein Foto, ein gescanntes Zertifikat |

Jeder Objekttyp hat in Gramps Web eine eigene Liste, siehe [Listen](../lists/).

## Personen und Familien

Eltern und Kinder sind nicht direkt miteinander verknüpft, sondern durch eine **Familie**. Eine Familie hat bis zu zwei Partner und eine beliebige Anzahl von Kindern:

- Deine Eltern und du sind durch die Familie verknüpft, in der du ein Kind bist.
- Deine Geschwister sind die anderen Kinder derselben Familie.
- Du und dein Ehepartner bilden eine weitere Familie, in der ihr zusammen mit euren Kindern Partner seid.

Eine Person kann in einer Familie Kind und in mehreren Familien Partner sein. Jedes Kind hat eine Beziehung zu jedem Elternteil, beispielsweise Geburt, Adoption oder Stiefkind, und jede Familie hat einen Beziehungstyp, beispielsweise verheiratet oder eingetragene Lebenspartnerschaft.

Deshalb bedeutet „Eltern hinzufügen“ zu einer Person, die Person als Kind zu einer Familie hinzuzufügen – das erledigt das [Stammbaumdiagramm](../tree-edit/) für dich in einem Schritt.

## Ereignisse

Eine Geburt, ein Tod oder eine Heirat ist kein Feld einer Person, sondern ein **eigenständiges Ereignis** mit einem Typ, einem Datum, einem Ort und einer Beschreibung. Personen sind mit einem **Rolle** genannten Merkmal mit einem Ereignis verknüpft: Die Person, deren Geburt es ist, hat die Rolle „Primär“, während eine andere Person mit demselben Ereignis beispielsweise als Zeuge verknüpft sein kann.

Ereignisse, die ein Paar betreffen, beispielsweise eine Heirat, gehören zur Familie und nicht zu einem der beiden Partner. Ein Ereignis kann auch von mehreren Personen gemeinsam genutzt werden – beispielsweise ein Volkszählungseintrag, der einen ganzen Haushalt aufführt –, anstatt einmal pro Person eingegeben zu werden.

Dies wirkt sich auf die Bearbeitung aus. Das Ereignis selbst – sein Typ, Datum, Ort und seine Beschreibung – ist für alle damit verknüpften Personen gleich. Wenn du ein gemeinsam genutztes Ereignis auf der Seite einer Person bearbeitest, wird es daher für alle geändert. Der Bearbeitungsdialog listet deshalb zuerst die anderen Teilnehmer auf, und die Felder werden erst nach **Für alle bearbeiten** bearbeitbar. Was zur Verknüpfung einer Person mit dem Ereignis gehört – die Rolle sowie Zitate, Notizen und Attribute, die nur für diese Person gelten –, wird auf der Ereignisseite im Bearbeitungsmodus im Tab **Teilnehmer** bearbeitet. Dort kannst du auch Teilnehmer hinzufügen und entfernen. Die Rolle eines Paten und die Notiz „mit Handzeichen unterschrieben“ gehören beispielsweise zur Verknüpfung des Paten mit der Taufe und nicht zur Taufe selbst.

Dasselbe gilt für andere Teile eines Datensatzes. Namen, Attribute, Adressen, Verknüpfungen, die Verbindung zwischen einem Kind und seiner Familie sowie die Verbindung zu einem Medienobjekt können eigene Zitate und Notizen haben – beispielsweise ein Zitat für einen Namen, der nur in einer Quelle vorkommt. Füge sie im Bearbeitungsdialog der Zeile hinzu; bei einer Medienverknüpfung mit dem Bleistift auf ihrer Kachel in der Galerie.

## Gemeinsam genutzte Objekte: Orte und Quellen

Orte, Quellen, Zitate, Aufbewahrungsorte, Notizen und Medienobjekte existieren unabhängig und können von beliebig vielen anderen Objekten referenziert werden. Dies hat einige Konsequenzen:

- **Einmal erstellen, oft auswählen.** Das Dorf, in dem zehn deiner Vorfahren geboren wurden, ist ein Ort, der in zehn Geburtsereignissen ausgewählt wird. Wenn du seinen Namen oder seine Koordinaten korrigierst, gilt die Korrektur überall.
- **Vor dem Auswählen erstellen.** Formulare in Gramps Web wählen bereits vorhandene Orte und Quellen aus. Erstelle zuerst einen neuen Ort oder eine neue Quelle mit der Schaltfläche **+** (Hinzufügen) in der oberen App-Leiste.
- **Orte sind verschachtelt.** Ein Ort kann von einem größeren Ort eingeschlossen sein – ein Dorf von einem Landkreis, der Landkreis von einem Land –, sodass du die gesamte Hierarchie nicht für jedes Dorf wiederholen musst.
- **Quellen und Zitate sind getrennt.** Eine Quelle ist das Kirchenbuch als Ganzes; ein Zitat ist der bestimmte Eintrag, der eine Tatsache belegt, mit seiner Seite, seinem Datum und deinem Vertrauen in ihn. Viele Zitate können auf dieselbe Quelle verweisen.

Wenn du versehentlich denselben Ort oder dieselbe Quelle zweimal erstellt hast, kannst du [die Duplikate zusammenführen](../lists/#merge).

## Bearbeiten der Seite eines Objekts

Klicke auf der Seite einer Quelle, eines Aufbewahrungsorts oder eines Medienobjekts im Bearbeitungsmodus auf den Titel, um ihn zu ändern (bei einem Medienobjekt seine Beschreibung). Drücke die Eingabetaste, klicke auf ✓ oder klicke an eine andere Stelle, um zu speichern; drücke Escape oder klicke auf ✕, um abzubrechen.

Die meisten Listen auf der Seite eines Objekts behalten die Reihenfolge bei, die du ihnen gibst, beispielsweise die Ereignisse, Namen, Attribute, Adressen, Zitate oder die Kinder einer Familie. Wähle im Bearbeitungsmodus eine Zeile aus und verschiebe sie mit den Aufwärts- und Abwärtsschaltflächen oder ziehe sie an ihre neue Position: Mit der Maus drückst du auf die Zeile und bewegst sie; auf einem Touchscreen drückst du auf die Zeile und hältst sie gedrückt, bis sie aufgenommen wird. Drücke beim Ziehen Escape, um abzubrechen. Medien in der Galerie können auf dieselbe Weise neu angeordnet werden, siehe [Profilbilder](../media/#profile-pictures).

## Die Hauptperson

Die Hauptperson ist die Person, bei der die Stammbaumdiagramme beginnen und die als standardmäßiger Ausgangspunkt für Berichte dient. Unter [Erste Anmeldung](../first-login/) erfährst du, wie du sie festlegst.

:::note[Anders als in Gramps Desktop]
In Gramps Desktop wird die Hauptperson in der Stammbaumdatenbank gespeichert, daher ist sie für alle Personen gleich, die diese Datenbank öffnen. Gramps Web verwendet sie nicht. Stattdessen wird die Hauptperson in deinem Browser für jeden Stammbaum getrennt gespeichert: Sie wird nicht mit anderen Benutzern geteilt und nicht auf einen anderen Browser oder ein anderes Gerät übertragen. Nachdem du einen Stammbaum aus Gramps Desktop importiert hast oder Gramps Web auf einem anderen Gerät verwendest, musst du sie erneut festlegen.
:::

## Eine empfohlene Reihenfolge

Wenn du eine neue Familie von Hand eingibst, vermeidest du mit dieser Reihenfolge das ständige Hin- und Herwechseln zwischen Formularen:

1. **Orte und Quellen.** Erstelle die benötigten Orte und, wenn du Quellen erfasst, die Quelle, mit der du arbeitest.
2. **Personen.** Füge die Personen mit ihren Geburts- und Sterbedaten sowie -orten hinzu. Am schnellsten geht dies im Bearbeitungsmodus des Stammbaumdiagramms, das die Familien für dich erstellt – siehe [Einen neuen Stammbaum beginnen](../start-tree/) und [Den Stammbaum bearbeiten](../tree-edit/).
3. **Weitere Ereignisse.** Öffne eine Familie (beispielsweise über den Tab Beziehungen einer Person), um die Heirat hinzuzufügen, und die Seite einer Person, um weitere Ereignisse hinzuzufügen.
4. **Zitate.** Füge im Tab Quellenzitate der Person, des Ereignisses oder eines anderen Objekts, das von einer Quelle belegt wird, ein neues Zitat hinzu, wähle die Quelle aus und gib die Seite ein.
5. **Notizen und Medien.** Hänge Transkriptionen, Fotos und Scans an – siehe [Mediendateien hinzufügen](../media/).

## Datumsangaben eingeben

Ein Datum wird in separaten Feldern für Jahr, Monat und Tag eingegeben, die auch mithilfe einer Datumsauswahl ausgefüllt werden können. Lass die Teile weg, die du nicht kennst: Ein Jahr allein ist ein gültiges Datum.
Anstatt einen genauen Tag zu erraten, beschreibe, was du tatsächlich weißt, indem du den Datumstyp mit den Chips über den Feldern auswählst. Ein Hinweis unter den Chips erklärt den ausgewählten Typ:

| Was du weißt | Typ | Beispiel |
|---|---|---|
| Das genaue Datum oder einen Teil davon | Regulär | 12. März 1850 oder nur 1850 |
| Ein ungefähres Datum | Ungefähr | ungefähr 1850 |
| Eine Grenze | Vor, Nach | vor 1900 |
| Das Datum liegt irgendwo innerhalb eines Zeitraums | Bereich | zwischen 1850 und 1855 (Felder „Frühestes“ und „Spätestes“) |
| Etwas dauerte einen Zeitraum an | Zeitspanne | von 1850 bis 1855 |

Bei einer Zeitspanne kann eines der beiden Daten („Von“ und „Bis“) leer bleiben. „von 1850“ oder „bis 1855“ ist daher eine Zeitspanne mit nur einem Datum.

Die Felder **Qualität** und **Kalender** befinden sich unter **Weitere Optionen**, das sich automatisch öffnet, wenn ein Datum eines der beiden verwendet. Die Qualität gibt an, wie du zu einem Datum gelangt bist: „Geschätzt“ für eine begründete Vermutung, „Berechnet“ für ein aus anderen Informationen abgeleitetes Datum, beispielsweise ein aus dem Alter beim Tod berechnetes Geburtsjahr.

:::caution[Ungefähre und geschätzte Daten umfassen jeweils 50 Jahre]
Wenn Gramps Daten vergleicht, behandelt es ein Datum vom Typ „ungefähr“ – und jedes Datum mit der Qualität „Geschätzt“ – als einen Bereich, der sich 50 Jahre vor bis 50 Jahre nach dem angegebenen Datum erstreckt. Wenn du beispielsweise die Personenliste nach Personen filterst, die zwischen 1840 und 1860 geboren wurden, wird auch eine Person gefunden, die „ungefähr 1880“ geboren wurde, da dieses Datum als Zeitraum von 1830 bis 1930 behandelt wird. Ebenso werden „vor“ und „nach“ so behandelt, dass sie sich bis zu 50 Jahre vor bzw. nach dem Datum erstrecken.

Dies kann zu überraschenden Ergebnissen führen. Verwende „ungefähr“ und „Geschätzt“ daher nur, wenn du das Datum nicht genauer eingrenzen kannst. Wenn du einen kürzeren Zeitraum kennst, ist ein Bereich wie „zwischen 1878 und 1882“ präziser.
:::

Mit dem Kalender kannst du ein Datum in dem Kalender eingeben, der im ursprünglichen Datensatz verwendet wurde, beispielsweise im Julianischen Kalender, anstatt es selbst umzurechnen.
