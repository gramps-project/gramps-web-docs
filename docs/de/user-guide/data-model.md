---
title: Wie Gramps Daten organisiert
description: Wie Gramps und Gramps Web einen Familienstammbaum als verknüpfte Personen, Familien, Ereignisse, Orte und Quellen organisieren und wie du Datumsangaben eingibst.
---

Gramps Web speichert einen Familienstammbaum nicht als Diagramm, sondern als separate Objekte – Personen, Familien, Ereignisse, Orte, Quellen und so weiter –, die miteinander verknüpft sind. Sobald du weißt, wie diese Objekte zusammenpassen, wird die Dateneingabe vorhersehbar: Alles, womit du etwas verknüpfen möchtest, muss zuerst vorhanden sein.

Gramps Web verwendet dasselbe Datenmodell wie Gramps Desktop, daher gilt alles auf dieser Seite für beide.

## Die Bausteine

| Objekt | Was es darstellt | Beispiele |
|---|---|---|
| Person | Eine Einzelperson | Du, deine Großmutter |
| Familie | Ein Paar, dessen Kinder oder beides | Deine Eltern und ihre Kinder |
| Ereignis | Etwas, das mit einem Datum und einem Ort stattgefunden hat | Geburt, Heirat, Volkszählung, Auswanderung |
| Ort | Eine geografische Position | Ein Dorf, eine Gemeinde, ein Land |
| Quelle | Ein Dokument oder eine Informationssammlung | Ein Kirchenbuch, eine Volkszählung, ein Buch |
| Beleg | Eine bestimmte Referenz innerhalb einer Quelle | Seite 12, Eintrag 3 im Kirchenbuch |
| Aufbewahrungsort | Der Ort, an dem eine Quelle aufbewahrt wird | Ein Archiv, eine Bibliothek, eine Website |
| Notiz | Freier Text | Eine Transkription, Forschungsnotizen |
| Medienobjekt | Eine Datei | Ein Foto, eine gescannte Urkunde |

Jeder Objekttyp hat in Gramps Web eine eigene Liste, siehe [Listen](../lists/).

## Personen und Familien

Eltern und Kinder sind nicht direkt miteinander verknüpft, sondern über eine **Familie**. Eine Familie hat bis zu zwei Partner und beliebig viele Kinder:

- Deine Eltern und du sind über die Familie verknüpft, in der du ein Kind bist.
- Deine Geschwister sind die anderen Kinder derselben Familie.
- Du und dein Ehepartner bildet eine weitere Familie, in der ihr Partner seid, zusammen mit euren Kindern.

Eine Person kann in einer Familie Kind und in mehreren Familien Partner sein. Jedes Kind hat zu jedem Elternteil eine Beziehung, etwa Geburt, Adoption oder Stiefkind, und jede Familie hat einen Beziehungstyp, etwa verheiratet oder eingetragene Lebenspartnerschaft.

Deshalb bedeutet „Eltern hinzufügen“ zu einer Person, die Person als Kind zu einer Familie hinzuzufügen – was das [Stammbaumdiagramm](../tree-edit/) in einem Schritt für dich erledigt.

## Ereignisse

Eine Geburt, ein Tod oder eine Heirat ist kein Feld einer Person, sondern ein eigenes **Ereignis** mit einem Typ, einem Datum, einem Ort und einer Beschreibung. Personen werden über eine **Rolle** mit einem Ereignis verknüpft: Die Person, deren Geburt es ist, hat die Rolle „Primär“, während jemand anderes mit demselben Ereignis beispielsweise als Zeuge verknüpft sein kann.

Ereignisse, die ein Paar betreffen, etwa eine Heirat, gehören zur Familie und nicht zu einem der beiden Partner. Ein Ereignis kann auch von mehreren Personen gemeinsam genutzt werden – zum Beispiel ein Volkszählungseintrag, in dem ein ganzer Haushalt aufgeführt ist –, anstatt einmal pro Person eingegeben zu werden.

Dies wirkt sich auf die Bearbeitung aus. Das Ereignis selbst – sein Typ, Datum, Ort und seine Beschreibung – ist für alle damit verknüpften Personen gleich. Wenn du ein gemeinsam genutztes Ereignis auf der Seite einer Person bearbeitest, änderst du es daher für alle. Der Bearbeitungsdialog listet deshalb zuerst die anderen Teilnehmer auf, und die Felder werden erst nach **Für alle bearbeiten** bearbeitbar. Was zur Verknüpfung einer einzelnen Person mit dem Ereignis gehört – die Rolle sowie Belege, Notizen und Attribute, die nur für diese Person gelten –, wird auf der Ereignisseite im Bearbeitungsmodus auf der Registerkarte **Teilnehmer** bearbeitet. Dort kannst du auch Teilnehmer hinzufügen und entfernen. Die Rolle eines Paten und die Notiz „mit einem Zeichen unterschrieben“ gehören beispielsweise zur Verknüpfung des Paten mit der Taufe und nicht zur Taufe selbst.

Dasselbe gilt für andere Bestandteile eines Datensatzes. Namen, Attribute, Adressen, die Verknüpfung zwischen einem Kind und seiner Familie sowie die Verknüpfung mit einem Medienobjekt können eigene Belege und Notizen haben – zum Beispiel ein Beleg für einen Namen, der nur in einer Quelle vorkommt. Füge sie im Bearbeitungsdialog der jeweiligen Zeile hinzu; bei einer Medienverknüpfung mit dem Stiftsymbol auf der Kachel in der Galerie.

## Gemeinsam genutzte Objekte: Orte und Quellen

Orte, Quellen, Belege, Aufbewahrungsorte, Notizen und Medienobjekte existieren eigenständig, und beliebig viele andere Objekte können auf dasselbe Objekt verweisen. Dies hat einige Folgen:

- **Einmal erstellen, oft auswählen.** Das Dorf, in dem zehn deiner Vorfahren geboren wurden, ist ein Ort, der in zehn Geburtsereignissen ausgewählt wird. Wenn du seinen Namen oder seine Koordinaten korrigierst, gilt die Korrektur überall.
- **Vor dem Auswählen erstellen.** Formulare in Gramps Web wählen Orte und Quellen aus, die bereits vorhanden sind. Erstelle zuerst einen neuen Ort oder eine neue Quelle mit der Schaltfläche **+** (Hinzufügen) in der oberen App-Leiste.
- **Orte sind verschachtelt.** Ein Ort kann von einem größeren Ort umschlossen sein – ein Dorf von einem Landkreis, der Landkreis von einem Land –, sodass du die gesamte Hierarchie nicht für jedes Dorf wiederholen musst.
- **Quellen und Belege sind getrennt.** Eine Quelle ist das gesamte Kirchenbuch; ein Beleg ist der konkrete Eintrag, der eine Tatsache stützt, mit seiner Seite, seinem Datum und deiner Einschätzung der Zuverlässigkeit. Viele Belege können auf dieselbe Quelle verweisen.

Wenn du versehentlich denselben Ort oder dieselbe Quelle zweimal erstellt hast, kannst du [Duplikate zusammenführen](../lists/#merge).

## Die Seite eines Objekts bearbeiten

Klicke auf der Seite einer Quelle, eines Aufbewahrungsorts oder eines Medienobjekts im Bearbeitungsmodus auf den Titel, um ihn zu ändern (bei einem Medienobjekt die Beschreibung). Drücke die Eingabetaste, klicke auf ✓ oder klicke an eine andere Stelle, um zu speichern; drücke die Escape-Taste oder klicke auf ✕, um abzubrechen.

Die meisten Listen auf der Seite eines Objekts behalten die von dir festgelegte Reihenfolge bei, zum Beispiel die Ereignisse, Namen, Attribute, Adressen, Belege oder die Kinder einer Familie. Wähle im Bearbeitungsmodus eine Zeile aus und verschiebe sie mit den Aufwärts- und Abwärtsschaltflächen oder ziehe sie an ihre neue Position: Drücke die Zeile mit der Maus und verschiebe sie; auf einem Touchscreen drücke die Zeile und halte sie gedrückt, bis sie aufgenommen wird. Drücke beim Ziehen die Escape-Taste, um abzubrechen. Medien in der Galerie können auf dieselbe Weise neu angeordnet werden, siehe [Profilbilder](../media/#profile-pictures).

## Die Hauptperson

Die Hauptperson ist die Person, mit der die Diagramme des Familienstammbaums beginnen und die der standardmäßige Ausgangspunkt für Berichte ist. Informationen zum Festlegen findest du unter [Erste Anmeldung](../first-login/).

:::note[Unterschied zu Gramps Desktop]
In Gramps Desktop wird die Hauptperson in der Datenbank des Familienstammbaums gespeichert und ist daher für alle Personen gleich, die diese Datenbank öffnen. Gramps Web verwendet sie nicht. Stattdessen wird die Hauptperson in deinem Browser gespeichert, für jeden Stammbaum getrennt: Sie wird nicht mit anderen Benutzern geteilt und folgt dir nicht in einen anderen Browser oder auf ein anderes Gerät. Nachdem du einen Stammbaum aus Gramps Desktop importiert hast oder Gramps Web auf einem anderen Gerät verwendest, musst du sie erneut festlegen.
:::

## Eine empfohlene Reihenfolge

Wenn du eine neue Familie von Hand eingibst, vermeidest du mit dieser Reihenfolge das ständige Wechseln zwischen Formularen:

1. **Orte und Quellen.** Erstelle die benötigten Orte und, falls du Quellen erfasst, die Quelle, aus der du arbeitest.
2. **Personen.** Füge die Personen mit ihren Geburts- und Sterbedaten und -orten hinzu. Am schnellsten geht das im Bearbeitungsmodus des Familienstammbaumdiagramms, das die Familien für dich erstellt – siehe [Einen neuen Stammbaum beginnen](../start-tree/) und [Den Familienstammbaum bearbeiten](../tree-edit/).
3. **Weitere Ereignisse.** Öffne eine Familie (zum Beispiel über die Registerkarte „Beziehungen“ einer Person), um die Heirat hinzuzufügen, und die Seite einer Person, um weitere Ereignisse hinzuzufügen.
4. **Belege.** Füge auf der Registerkarte „Quellenbelege“ der Person, des Ereignisses oder eines anderen Objekts, das von einer Quelle gestützt wird, einen neuen Beleg hinzu, wähle die Quelle aus und gib die Seite ein.
5. **Notizen und Medien.** Hänge Transkriptionen, Fotos und Scans an – siehe [Mediendateien hinzufügen](../media/).

## Datumsangaben eingeben

Ein Datum wird in separaten Feldern für Jahr, Monat und Tag eingegeben, die auch mit einem Datumswähler ausgefüllt werden können. Lass die Teile weg, die du nicht kennst: Ein Jahr allein ist ein gültiges Datum.
Anstatt einen genauen Tag zu erraten, beschreibe, was du tatsächlich weißt, indem du den Datumstyp mit den Chips über den Feldern auswählst. Ein Hinweis unter den Chips erklärt den ausgewählten Typ:

| Was du weißt | Typ | Beispiel |
|---|---|---|
| Das genaue Datum oder einen Teil davon | Regulär | 12. März 1850 oder nur 1850 |
| Ein ungefähres Datum | Ungefähr | ungefähr 1850 |
| Eine Grenze | Vor, Nach | vor 1900 |
| Das Datum liegt irgendwo innerhalb eines Zeitraums | Zeitraum | zwischen 1850 und 1855 (Felder „Frühestes“ und „Spätestes“) |
| Etwas dauerte einen Zeitraum an | Zeitspanne | von 1850 bis 1855 |

Bei einer Zeitspanne kann eines der beiden Daten („Von“ und „Bis“) leer gelassen werden. „Ab 1850“ oder „bis 1855“ ist daher eine Zeitspanne mit nur einem Datum.

Die Felder **Qualität** und **Kalender** befinden sich unter **Weitere Optionen**. Dieser Bereich wird automatisch geöffnet, wenn ein Datum eines der beiden Felder verwendet. Die Qualität dokumentiert, wie du zu einem Datum gelangt bist: „Geschätzt“ für eine begründete Vermutung und „Berechnet“ für ein aus anderen Informationen abgeleitetes Datum, etwa ein aus dem Alter beim Tod berechnetes Geburtsjahr.

:::caution[Ungefähre und geschätzte Daten umfassen jeweils 50 Jahre]
Wenn Gramps Daten vergleicht, behandelt es ein Datum des Typs „ungefähr“ – und jedes Datum mit der Qualität „Geschätzt“ – als einen Zeitraum, der sich 50 Jahre vor und 50 Jahre nach dem angegebenen Datum erstreckt. Wenn du beispielsweise die Personenliste nach Personen filterst, die zwischen 1840 und 1860 geboren wurden, wird auch eine Person gefunden, die „ungefähr 1880“ geboren wurde, da dieses Datum als Zeitraum von 1830 bis 1930 behandelt wird. Ebenso werden „vor“ und „nach“ so behandelt, dass sie sich bis zu 50 Jahre vor beziehungsweise nach dem Datum erstrecken.

Dies kann zu überraschenden Ergebnissen führen. Verwende „ungefähr“ und „Geschätzt“ daher nur, wenn du das Datum nicht weiter eingrenzen kannst. Wenn du einen kürzeren Zeitraum kennst, ist ein Zeitraum wie „zwischen 1878 und 1882“ genauer.
:::

Mit dem Kalender kannst du ein Datum in dem Kalender eingeben, der im ursprünglichen Datensatz verwendet wurde, etwa im Julianischen Kalender, anstatt es selbst umzurechnen.
