---
title: Private Datensätze
description: 'Wie private Datensätze in Gramps Web funktionieren: wer sie sehen kann, wie Datensätze als privat markiert werden und was du beachten solltest.'
---

Jeder Datensatz im Stammbaum kann als privat markiert werden. Zusammen mit den [Benutzerrollen](../../install_setup/users/#user-roles) entscheidet dies, wer was sieht.

## Wer kann was sehen?

Gramps Web ist niemals öffentlich zugänglich: Nur Benutzer mit einem Konto können überhaupt etwas sehen. „Öffentlich“ bedeutet in Gramps einfach „nicht privat“, also für jeden angemeldeten Benutzer des Stammbaums sichtbar.

| Rolle | Öffentliche Datensätze | Private Datensätze |
|---|---|---|
| Gast | anzeigen | – |
| Mitglied | anzeigen | anzeigen |
| Mitwirkender | anzeigen, hinzufügen | anzeigen, hinzufügen |
| Bearbeiter, Eigentümer, Administrator | anzeigen, hinzufügen, bearbeiten, löschen | anzeigen, hinzufügen, bearbeiten, löschen |

Für Gäste existieren private Datensätze nicht: Sie werden aus Seiten, Listen, Suchergebnissen, Diagrammen, Berichten, Exporten und Antworten des KI-Assistenten ausgeschlossen. Dies wird beim Lesen der Datenbank durch den Server durchgesetzt, nicht durch das Ausblenden von Inhalten in der App. Daher kann ein Gast auch auf keinem anderen Weg auf private Daten zugreifen.

Konten, die noch nicht genehmigt wurden (nach der [Selbstregistrierung](../registration/)), können sich überhaupt nicht anmelden.

Wenn also Verwandte oder andere Personen mit einem Gastkonto bestimmte Informationen nicht sehen sollen, markiere sie als privat. Wenn alle Benutzer eines Stammbaums alles sehen dürfen, gib ihnen die Rolle „Mitglied“ (oder eine höhere Rolle); dann müssen keine Datensätze als privat markiert werden.

## Lebende Personen sind nicht automatisch privat

Nichts wird automatisch privat gemacht – auch nicht Personen, die noch leben. Die Daten lebender Personen sind für Gäste sichtbar, bis du sie als privat markierst. Dies gilt auch für importierte Stammbäume.

So machst du in Gramps Web die wahrscheinlich lebenden Personen privat:

1. Öffne in der Personenliste den [erweiterten Filter](../lists/#advanced-filter) und füge die Bedingung „Wahrscheinlich lebende Personen“ hinzu (lasse das Datum für den heutigen Tag leer). Wende den Filter an.
2. Klicke auf **Auswählen**, aktiviere das Kontrollkästchen in der Kopfzeile und wähle **Alle auswählen**.
3. Wähle die Aktion **Privatsphäre** und markiere die Datensätze als privat.

„Wahrscheinlich lebend“ wird anhand der Daten der Person und ihrer Verwandten geschätzt. Personen ohne verwertbare Daten gelten als lebend. Überprüfe das Ergebnis und beachte, dass sich die Schätzung ändern kann, wenn du weitere Daten hinzufügst.

Wenn du eine Person als privat markierst, wird die Person ausgeblendet, nicht jedoch ihre Ereignisse, Notizen, Medien oder Familien – siehe unten. Gramps Desktop bietet weitere Werkzeuge, um viele zusammengehörige Datensätze gleichzeitig als privat zu markieren. Du kannst diese mit dem [Sync-Addon](../../administration/sync/) verwenden.

Personen, die später sterben, werden ebenfalls nicht automatisch öffentlich. Ob du das möchtest, bleibt dir überlassen – viele Forscher ziehen es vor, gesammelte Informationen eine Zeit lang privat zu halten.

## Die Schlosssymbole verstehen

Benutzer, die private Daten anzeigen können, sehen neben privaten Elementen ein Schloss. Es gibt zwei Arten:

- **Ausgefülltes Schloss** – der Datensatz selbst ist privat. Auf der Seite einer Person bedeutet ein ausgefülltes Schloss neben einem Ereignis beispielsweise, dass das Ereignis privat ist, und neben einem Kind, dass das Kind privat ist.
- **Umrissenes Schloss** – nur der *Link* ist privat, nicht der Datensatz, zu dem er führt. Beispielsweise kann der Link einer Person zu einem Ereignis privat sein, während das Ereignis selbst öffentlich ist. Das Ereignis wird dann auf der Seite dieser Person ausgeblendet, bleibt aber an anderer Stelle sichtbar, etwa auf den Seiten anderer Teilnehmer oder in der Ereignisliste.

Wenn sowohl der Datensatz als auch sein Link privat sind, wird das ausgefüllte Schloss angezeigt.

Dieselbe Unterscheidung gilt für Kinder (das Kind oder der Link des Kindes zur Familie), Zuordnungen, Quell-Repository-Links und Medien in einer Galerie. Namen, Attribute, Adressen und URLs gehören zu ihrem Datensatz und haben nur das ausgefüllte Schloss.

## Etwas als privat markieren

Du benötigst Bearbeitungsberechtigungen, um die Privatsphäre zu ändern.

- **Ein ganzer Datensatz**: Öffne seine Seite, wechsle in den Bearbeitungsmodus und klicke in der Werkzeugleiste auf die Schaltfläche mit dem Schloss.
- **Teil eines Datensatzes** – ein alternativer Name, ein Attribut, eine Adresse, eine URL, eine Zuordnung, ein Kinder-Link oder ein Repository-Link: Öffne den Bearbeitungsdialog dieses Elements und aktiviere den Schalter **Privat**. Für den primären Namen gibt es keinen Schalter, da die Person sonst als „Privat“ angezeigt würde.
- **Ein Ereignis von der Seite einer Person oder Familie**: Im Bearbeitungsdialog des Ereignisses gibt es einen Schalter für die Privatsphäre des Ereignisses selbst. Wenn das Ereignis mit anderen Personen geteilt wird, kann es erst nach **Für alle bearbeiten** bearbeitet werden, da es für alle diese Personen privat ist.
- **Der Link einer Person zu einem Ereignis**: Öffne auf der Ereignisseite die Zeile des Teilnehmers im Bearbeitungsmodus. Der dortige Schalter für die Privatsphäre gilt nur für den Link dieses Teilnehmers, sodass das Ereignis für die anderen Teilnehmer sichtbar bleibt.
- **Ein Medienobjekt in einer Galerie**: Klicke im Bearbeitungsmodus auf das Schloss in der Ecke der Kachel.
- **Viele Datensätze gleichzeitig**: Wähle sie in einer Liste aus und nutze die Aktion **Privatsphäre**, siehe [Listen](../lists/#tags-and-privacy).

Um zu prüfen, welche Datensätze in einer Liste privat sind, aktiviere die Spalte **Privatsphäre** in der Spaltenauswahl der Liste.

## Was du beachten solltest

- Wenn du einen Datensatz als privat markierst, werden die Datensätze, auf die er verweist, nicht ebenfalls privat. Wenn eine Person privat ist, sind ihre Ereignisse, die Familien, denen sie angehört, und die an sie angehängten Notizen weiterhin sichtbar, sofern sie nicht selbst privat sind. Verwende den erweiterten Filter oder die Spalte **Privatsphäre**, um zusammengehörige Datensätze zu überprüfen.
- Wenn du eine Familie oder ein Ereignis als privat markierst, wird es ausgeblendet, nicht jedoch die darin enthaltenen Personen.
- [DNA-Übereinstimmungen und Y-DNA-Daten](../dna-matches/#private-matches) haben in ihren Dialogen einen eigenen Schalter **Privat**.
- Von einem Benutzer erstellte Exporte und Medienarchive, der private Daten nicht anzeigen kann, enthalten keine privaten Datensätze oder Dateien.
- Die Privatsphäre ist eine Gramps-Funktion. Daher sind in Gramps Desktop als privat markierte Datensätze auch in Gramps Web privat und umgekehrt.
