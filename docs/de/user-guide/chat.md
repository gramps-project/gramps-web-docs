---
title: Den KI-Assistenten verwenden
description: Wie du dem KI-Assistenten von Gramps Web Fragen zu deinem Stammbaum oder zu Gramps Web stellst und ihn Änderungen vorschlagen lässt.
---

Die Ansicht **Assistent** in Gramps Web (falls sie in deiner Installation aktiviert ist) bietet Zugriff auf einen KI-Assistenten, der Fragen zu deinem Stammbaum – und zur Verwendung von Gramps Web – beantwortet.

:::caution
Wie bei jedem KI-Assistenten können Antworten falsch sein. Verwende die Links in der Antwort, um die zugrunde liegenden Datensätze zu überprüfen.
:::

## Funktionsweise

Der Assistent kennt deinen Stammbaum nicht im Voraus. Um eine Frage zu beantworten, sucht ein Large Language Model die benötigten Datensätze heraus, ähnlich wie du selbst:

- es durchsucht den Stammbaum mit der [Volltextsuche](../search/),
- es filtert Personen, Ereignisse und Familien nach Kriterien wie Namen, Daten, Orten oder der Anzahl der Kinder,
- es findet Vorfahren, Nachkommen und andere Verwandte einer Person samt ihrer Beziehung,
- es liest vollständige Datensätze von Personen, Familien, Ereignissen, Orten und Notizen.

Anschließend beantwortet es die Frage auf Grundlage der gefundenen Datensätze und fügt Links zu ihnen hinzu. Während der Verarbeitung werden die verwendeten Werkzeuge angezeigt, sodass du den Vorgang verfolgen kannst. Fragen, deren Bearbeitung länger dauert, werden im Hintergrund ausgeführt – du kannst zu einer anderen Seite navigieren und später zurückkehren.

Der Assistent beantwortet Fragen zu deiner Familie ausschließlich anhand deines Stammbaums, nicht anhand des Allgemeinwissens des Sprachmodells – auch bei bekannten Personen. Wenn der Stammbaum etwas nicht enthält, sagt er das und nennt verwandte Informationen, die er beispielsweise in einer Notiz gefunden hat. Er sieht nur das, was du sehen darfst: Links zu privaten Datensätzen werden für Benutzer, die sie nicht anzeigen können, als einfacher Text dargestellt.

Rückfragen behalten den Kontext früherer Fragen in derselben Unterhaltung bei. Du kannst also nach einer Frage zu einer Person fragen: „Und wann ist er gestorben?“.

## Was du fragen kannst

- **Fakten zu Personen**: „Wann wurde Mary Smith geboren?“ oder „Wie heißen die Kinder von John Doe?“
- **Verwandte**: „Wer sind die Großeltern von Jane Smith?“ oder „Welche Nachkommen von Johann Meyer sind nach Amerika ausgewandert?“
- **Suchen mit Kriterien**: „Wer wurde nach 1850 in London geboren?“, „Liste die Eheschließungen zwischen 1920 und 1950 auf“ oder „Welche Paare hatten fünf oder mehr Kinder?“
- **Orte**: „Welche Ereignisse fanden in Paris statt?“ oder „Wer wurde in Dänemark geboren?“ – Orte innerhalb eines größeren Ortes werden eingeschlossen.
- **Notizen**: „Was steht in den Notizen über den Hof der Familie Meyer?“

Fragen, die den gesamten Stammbaum auf einmal benötigen, wie „Was ist der häufigste Vorname?“, funktionieren weniger gut, da der Assistent pro Abfrage nur eine begrenzte Anzahl von Datensätzen sieht.

## Fragen zu Gramps Web

Du kannst auch fragen, wie du etwas in Gramps Web erledigst, zum Beispiel „Wie führe ich zwei Personen zusammen?“ oder „Wie kann ich eine Person als privat markieren?“. Bei solchen Fragen liest der Assistent diese Dokumentation anstelle deines Stammbaums und verlinkt die Seite, auf der seine Antwort basiert. Er teilt dir außerdem mit, wenn eine Funktion eine Rolle erfordert, die du nicht hast, oder vom Serveradministrator aktiviert werden muss. Dies funktioniert, sofern der Serveradministrator die Funktion nicht deaktiviert hat.

## Nach Bildern fragen

Wenn der Serveradministrator dies aktiviert hat, enthält das Eingabefeld eine Schaltfläche zum Anhängen von Bildern. Du kannst auch ein Bild einfügen oder Bilddateien auf das Eingabefeld ziehen. An eine Frage können bis zu vier Bilder angehängt werden, beispielsweise ein Scan eines Kirchenbuchs, um zu fragen: „Wer wird in diesem Eintrag erwähnt, und befinden sich die Personen in meinem Stammbaum?“

Die Bilder werden nur zusammen mit der Frage gesendet, an die sie angehängt sind. Rückfragen können sich auf die Aussagen des Assistenten zu den Bildern beziehen, nicht jedoch auf die Bilder selbst. Hänge sie daher bei Bedarf erneut an. Wenn es für deinen Stammbaum eine Begrenzung der KI-Nutzung gibt, zählt jedes Bild wie eine zusätzliche Frage.

## Den Assistenten deinen Stammbaum ändern lassen

Wenn der Serveradministrator dies aktiviert hat, können Bearbeiter, Eigentümer und Administratoren den Assistenten bitten, den Stammbaum zu ändern, zum Beispiel „Füge am 3. Mai 1802 in St. Mary's eine Taufe für Johann Meyer hinzu“ oder „Korrigiere das Geburtsjahr von Anna Smith; es sollte 1871 sein“.

Der Assistent ändert niemals selbstständig etwas. Er antwortet mit einer Karte **Vorgeschlagene Änderungen**, in der jeder Datensatz aufgeführt ist, den er hinzufügen, bearbeiten oder löschen würde. Die alten Werte sind durchgestrichen, die neuen Werte hervorgehoben. Nichts geschieht, bis du auf **Anwenden** klickst. Die Änderungen werden anschließend in einem Schritt vorgenommen. Du kannst sie wie jede andere Bearbeitung rückgängig machen – über die angezeigte Nachricht oder in der [Änderungshistorie](../revisions/).

Prüfe einen Vorschlag sorgfältig, bevor du ihn anwendest – insbesondere, ob der Assistent die richtige Person ausgewählt hat und ob er keinen neuen Datensatz (etwa einen Ort oder eine Quelle) hinzugefügt hat, der bereits unter einem leicht abweichenden Namen in deinem Stammbaum existiert. Wenn ein Vorschlag nicht ganz richtig ist, teile mit, was geändert werden soll, und der Assistent erstellt einen neuen Vorschlag.

Sobald ein Vorschlag angewendet wurde, können ältere Vorschläge in derselben Unterhaltung nicht mehr angewendet werden, da sie für den Zustand des Stammbaums vor der Änderung erstellt wurden. Dasselbe geschieht, wenn einer der betroffenen Datensätze inzwischen geändert wurde.

## Tipps zum Stellen von Fragen

- **Nenne die Personen.** Du kannst nach „meiner Großmutter“ fragen, wenn der Eigentümer des Stammbaums [dein Konto mit einer Person verknüpft hat](../../administration/users/#edit-a-user) (Gramps Web API 3.27 oder höher). Andernfalls weiß der Assistent nicht, wer du bist, selbst wenn du eine Hauptperson ausgewählt hast. Frage daher nach „der Großmutter von Anna Smith (geboren 1950)“. Du kannst auch Gramps-IDs verwenden, z. B. „die Kinder von I0042“.
- **Sei spezifisch**, wenn Namen häufig vorkommen: „Wann hat der 1850 in Boston geborene John Smith geheiratet?“ ist besser als „Wann hat John Smith geheiratet?“
- **Verwende deine Sprache.** Du kannst in deiner eigenen Sprache fragen und erhältst Antworten in derselben Sprache.
- **Frage anders erneut**, wenn eine Antwort unvollständig wirkt – nenne beispielsweise den Ort oder den Zeitraum, der dich interessiert.

:::tip
Teile deine Erfahrungen mit Dingen, die funktionieren oder nicht funktionieren, mit der Community.
:::
