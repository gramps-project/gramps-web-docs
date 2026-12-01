---
title: Wie Gramps Daten organisiert
description: Wie Gramps und Gramps Web einen Stammbaum als verknüpfte Personen, Familien, Ereignisse, Orte und Quellen organisieren und wie du Datumsangaben eingibst.
---

Gramps Web speichert einen Stammbaum nicht als Diagramm, sondern als separate Objekte – Personen, Familien, Ereignisse, Orte, Quellen und so weiter –, die miteinander verknüpft sind. Sobald du weißt, wie diese Objekte zusammenpassen, wird die Dateneingabe vorhersehbar: Alles, womit du etwas verknüpfen möchtest, muss zuerst vorhanden sein.

Gramps Web verwendet dasselbe Datenmodell wie Gramps Desktop, daher gilt alles auf dieser Seite für beide.

## Die Bausteine

| Objekt | Was es darstellt | Beispiele |
|---|---|---|
| Person | Eine Einzelperson | Du, deine Großmutter |
| Familie | Ein Paar, dessen Kinder oder beides | Deine Eltern und ihre Kinder |
| Ereignis | Etwas, das mit einem Datum und einem Ort geschehen ist | Geburt, Heirat, Volkszählung, Auswanderung |
| Ort | Ein geografischer Ort | Ein Dorf, eine Pfarrei, ein Land |
| Quelle | Ein Dokument oder eine Sammlung von Informationen | Ein Kirchenbuch, eine Volkszählung, ein Buch |
| Zitat | Eine bestimmte Referenz innerhalb einer Quelle | Seite 12, Eintrag 3 des Kirchenbuchs |
| Aufbewahrungsort | Wo eine Quelle aufbewahrt wird | Ein Archiv, eine Bibliothek, eine Website |
| Notiz | Freier Text | Eine Transkription, Forschungsnotizen |
| Medienobjekt | Eine Datei | Ein Foto, ein gescanntes Zertifikat |

Jeder Objekttyp hat seine eigene Liste in Gramps Web, siehe [Listen](../lists/).

## Personen und Familien

Eltern und Kinder sind nicht direkt miteinander verknüpft, sondern über eine **Familie**. Eine Familie hat bis zu zwei Partner und beliebig viele Kinder:

- Deine Eltern und du sind über die Familie verknüpft, in der du ein Kind bist.
- Deine Geschwister sind die anderen Kinder derselben Familie.
- Du und dein Ehepartner bildet eine weitere Familie, in der ihr gemeinsam mit euren Kindern Partner seid.

Eine Person kann in einer Familie ein Kind und in mehreren Familien ein Partner sein. Jedes Kind hat zu jedem Elternteil eine Beziehung, etwa Geburt, Adoption oder Stiefkind, und jede Familie hat einen Beziehungstyp, etwa verheiratet oder eingetragene Partnerschaft.

Deshalb bedeutet das „Hinzufügen von Eltern“ zu einer Person, die Person als Kind zu einer Familie hinzuzufügen – das erledigt das [Stammbaumdiagramm](../tree-edit/) für dich in einem Schritt.

## Ereignisse

Eine Geburt, ein Tod oder eine Heirat ist kein Feld einer Person, sondern ein eigenes **Ereignis** mit einem Typ, einem Datum, einem Ort und einer Beschreibung. Personen werden mit einer **Rolle** mit einem Ereignis verknüpft: Die Person, deren Geburt es ist, hat die Rolle „Primär“, während eine andere Person mit demselben Ereignis beispielsweise als Zeuge verknüpft sein kann.

Ereignisse, die ein Paar betreffen, etwa eine Heirat, gehören zur Familie und nicht zu einem der beiden Partner. Ein Ereignis kann auch von mehreren Personen gemeinsam genutzt werden – beispielsweise ein Volkszählungseintrag, in dem ein ganzer Haushalt aufgeführt ist –, anstatt einmal pro Person eingegeben zu werden.

Dies wirkt sich auf die Bearbeitung aus. Das Ereignis selbst – sein Typ, Datum, Ort und seine Beschreibung – ist für alle damit verknüpften Personen gleich. Wenn du ein gemeinsam genutztes Ereignis auf der Seite einer Person bearbeitest, änderst du es daher für alle Beteiligten. Der Bearbeitungsdialog listet deshalb zuerst die anderen Teilnehmer auf; die Felder können erst nach **Für alle bearbeiten** bearbeitet werden. Was zur Verknüpfung einer Person mit dem Ereignis gehört – die Rolle sowie Zitate, Notizen und Attribute, die nur für diese Person gelten –, wird auf der Ereignisseite im Bearbeitungsmodus im Tab **Teilnehmer** bearbeitet. Dort kannst du auch Teilnehmer hinzufügen und entfernen. Die Rolle eines Paten und die Notiz „mit Handzeichen unterschrieben“ gehören beispielsweise zur Verknüpfung des Paten mit der Taufe und nicht zur Taufe selbst.

## Gemeinsam genutzte Objekte: Orte und Quellen

Orte, Quellen, Zitate, Aufbewahrungsorte, Notizen und Medienobjekte existieren unabhängig voneinander, und beliebig viele andere Objekte können auf dasselbe Objekt verweisen. Dies hat einige Konsequenzen:

- **Einmal erstellen, oft auswählen.** Das Dorf, in dem zehn deiner Vorfahren geboren wurden, ist ein Ort, der in zehn Geburtsereignissen ausgewählt wird. Wenn du seinen Namen oder seine Koordinaten korrigierst, gilt die Korrektur überall.
- **Vor dem Auswählen erstellen.** Formulare in Gramps Web wählen bereits vorhandene Orte und Quellen aus. Erstelle zuerst einen neuen Ort oder eine neue Quelle mit der Schaltfläche **+** (Hinzufügen) in der oberen App-Leiste.
- **Orte sind verschachtelt.** Ein Ort kann von einem größeren Ort eingeschlossen sein – ein Dorf von einem Landkreis, der Landkreis von einem Land –, sodass du die gesamte Hierarchie nicht für jedes Dorf wiederholen musst.
- **Quellen und Zitate sind getrennt.** Eine Quelle ist das Kirchenbuch als Ganzes; ein Zitat ist der konkrete Eintrag, der eine Tatsache belegt, mit seiner Seite, seinem Datum und deiner Einschätzung der Zuverlässigkeit. Viele Zitate können auf dieselbe Quelle verweisen.

Wenn du versehentlich denselben Ort oder dieselbe Quelle zweimal erstellt hast, kannst du [die Duplikate zusammenführen](../lists/#merge).

## Die Seite eines Objekts bearbeiten

Klicke auf der Seite einer Quelle, eines Aufbewahrungsorts oder eines Medienobjekts im Bearbeitungsmodus auf den Titel, um ihn zu ändern (bei einem Medienobjekt die Beschreibung). Drücke die Eingabetaste, klicke auf ✓ oder klicke an eine andere Stelle, um zu speichern; drücke die Esc-Taste oder klicke auf ✕, um abzubrechen.

Die meisten Listen auf der Seite eines Objekts behalten die von dir festgelegte Reihenfolge bei, beispielsweise die Ereignisse, Namen, Attribute, Adressen, Zitate oder die Kinder einer Familie. Wähle im Bearbeitungsmodus eine Zeile aus und verschiebe sie mit den Auf- und Abwärtsschaltflächen oder ziehe sie an ihre neue Position: Mit der Maus drückst du auf die Zeile und verschiebst sie; auf einem Touchscreen drückst du auf die Zeile und hältst sie gedrückt, bis sie aufgenommen wird. Drücke während des Ziehens die Esc-Taste, um abzubrechen. Medien in der Galerie können auf dieselbe Weise neu angeordnet werden, siehe [Profilbilder](../media/#profile-pictures).

## Die Hauptperson

Die Hauptperson ist die Person, mit der die Stammbaumdiagramme beginnen und die den standardmäßigen Ausgangspunkt für Berichte bildet. Siehe [Erste Anmeldung](../first-login/), um zu erfahren, wie du sie festlegst.

:::note[Anders als in Gramps Desktop]
In Gramps Desktop wird die Hauptperson in der Stammbaumdatenbank gespeichert, daher ist sie für alle Personen gleich, die diese Datenbank öffnen. Gramps Web verwendet sie nicht. Stattdessen wird die Hauptperson in deinem Browser gespeichert, für jeden Stammbaum separat: Sie wird nicht mit anderen Benutzern geteilt und folgt dir nicht in einen anderen Browser oder auf ein anderes Gerät. Nach dem Import eines Stammbaums aus Gramps Desktop oder wenn du Gramps Web auf einem anderen Gerät verwendest, musst du sie erneut festlegen.
:::

## Eine empfohlene Reihenfolge

Wenn du eine neue Familie von Hand eingibst, vermeidest du mit dieser Reihenfolge das ständige Hin- und Herwechseln zwischen Formularen:

1. **Orte und Quellen.** Erstelle die benötigten Orte und, wenn du Quellen erfasst, die Quelle, mit der du arbeitest.
2. **Personen.** Füge die Personen mit ihren Geburts- und Sterbedaten sowie -orten hinzu. Am schnellsten geht dies im Bearbeitungsmodus des Stammbaumdiagramms, das die Familien für dich erstellt – siehe [Einen neuen Stammbaum starten](../start-tree/) und [Den Stammbaum bearbeiten](../tree-edit/).
3. **Weitere Ereignisse.** Öffne eine Familie (beispielsweise über den Tab „Beziehungen“ einer Person), um die Heirat hinzuzufügen, und die Seite einer Person, um weitere Ereignisse hinzuzufügen.
4. **Zitate.** Füge im Tab „Quellenzitate“ der Person, des Ereignisses oder eines anderen Objekts, das von einer Quelle gestützt wird, ein neues Zitat hinzu, wähle die Quelle aus und gib die Seite ein.
5. **Notizen und Medien.** Füge Transkriptionen, Fotos und Scans hinzu – siehe [Mediendateien hinzufügen](../media/).

## Datumsangaben eingeben

Ein Datum wird in separaten Feldern für Jahr, Monat und Tag eingegeben, die auch mithilfe eines Datumsauswahlfelds ausgefüllt werden können. Lass die Teile weg, die du nicht kennst: Ein Jahr allein ist ein gültiges Datum.

Anstatt einen genauen Tag zu erraten, beschreibe, was du tatsächlich weißt, indem du den Typ des Datums mit den Chips oberhalb der Felder auswählst. Ein Hinweis unter den Chips erklärt den ausgewählten Typ:

| Was du weißt | Typ | Beispiel |
|---|---|---|
| Das genaue Datum oder einen Teil davon | Regulär | 12. März 1850 oder nur 1850 |
| Ein ungefähres Datum | Ungefähr | ungefähr 1850 |
| Eine Grenze | Vor, Nach | vor 1900 |
| Das Datum liegt irgendwo innerhalb eines Zeitraums | Bereich | zwischen 1850 und 1855 (Felder „Frühestes“ und „Spätestes“) |
| Etwas dauerte einen Zeitraum lang | Zeitspanne | von 1850 bis 1855 |

Bei einer Zeitspanne kann eines der beiden Daten („Von“ und „Bis“) leer gelassen werden, sodass „ab 1850“ oder „bis 1855“ eine Zeitspanne mit nur einem Datum ist.

Die Felder **Qualität** und **Kalender** befinden sich unter **Weitere Optionen**. Dieser Bereich wird automatisch geöffnet, wenn ein Datum eines der beiden Felder verwendet. Die Qualität dokumentiert, wie du zu einem Datum gelangt bist: „Geschätzt“ für eine begründete Vermutung, „Berechnet“ für ein aus anderen Informationen abgeleitetes Datum, beispielsweise ein aus dem Alter beim Tod berechnetes Geburtsjahr.

:::caution[Ungefähre und geschätzte Daten umfassen jeweils 50 Jahre]
Wenn Gramps Daten vergleicht, behandelt es ein Datum des Typs „ungefähr“ – und jedes Datum mit der Qualität „Geschätzt“ – als einen Bereich, der sich 50 Jahre vor bis 50 Jahre nach dem angegebenen Datum erstreckt. Wenn du beispielsweise die Personenliste nach Personen filterst, die zwischen 1840 und 1860 geboren wurden, wird auch eine Person gefunden, die „ungefähr 1880“ geboren wurde, weil dieses Datum als Zeitraum von 1830 bis 1930 betrachtet wird. Ebenso werden „vor“ und „nach“ so behandelt, dass sie sich bis zu 50 Jahre vor beziehungsweise nach dem Datum erstrecken.

Dies kann zu überraschenden Ergebnissen führen. Verwende „ungefähr“ und „Geschätzt“ daher nur, wenn du das Datum nicht genauer eingrenzen kannst. Wenn du einen kürzeren Zeitraum kennst, ist ein Bereich wie „zwischen 1878 und 1882“ präziser.
:::

Mit dem Kalender kannst du ein Datum in dem Kalender eingeben, der im Originaleintrag verwendet wurde, beispielsweise im Julianischen Kalender, anstatt es selbst umzurechnen.
