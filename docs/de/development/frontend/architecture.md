---
title: Architektur
description: 'Architektur des Gramps-Web-Frontends: Webkomponenten, Datenfluss und Authentifizierung.'
---

## Komponenten

Das Frontend ist aus Webkomponenten aufgebaut. Sie sind in den Javascript-Dateien im Verzeichnis `src` definiert.

Typischerweise definiert jede Datei eine Komponente, beginnend mit
```javascript
class GrampsjsSomeElement extends LitElement
```
und endend mit
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
das das neue HTML-Element `grampsjs-some-element` definiert, das an anderer Stelle verwendet werden kann.

Der Haupteinstiegspunkt, der in `index.html` eingebunden ist, ist das in `GrampsJs.js` definierte Element `gramps-js`. Es enthält die Definition aller einzelnen Seiten (die einfach Elementen entsprechen, die abhängig von der Route/URL angezeigt oder ausgeblendet werden), des Menüs und des Routings.

Die Komponenten im Verzeichnis `src/views` entsprechen normalerweise ganzseitigen Komponenten, die Daten vom Backend abrufen (z. B. die Ansicht der Personenliste), während Komponenten in `src/components` normalerweise kleinere Bausteine sind, die innerhalb der Ansichten verwendet werden und ihre Daten aus Attributen erhalten, die von ihrem übergeordneten Element bereitgestellt werden. Diese Trennung ist jedoch nicht strikt.

## Datenfluss

Daten werden über die Methoden `apiGet`, `apiPut` und `apiPost` in `src/api.js` mit dem Backend/API ausgetauscht, die sich automatisch um die Authentifizierung kümmern.

Daten werden über Eigenschaften von übergeordneten Komponenten an untergeordnete Komponenten weitergegeben (siehe z. B. die [Lit-Dokumentation](https://lit.dev/docs/components/properties/)).

Wenn Daten von einer untergeordneten Komponente zurück an eine übergeordnete Komponente übergeben werden müssen, werden benutzerdefinierte Ereignisse verwendet, die mit der Funktion `fireEvent` in `src/api.js` ausgelöst und mit der `@`-Syntax von Lit abgehört werden können [(Dokumentation)](https://lit.dev/docs/components/events/).

## Authentifizierung

Das Aktualisierungstoken und das Authentifizierungstoken werden im lokalen Speicher des Browsers gespeichert. Wenn ein API-Aufruf durchgeführt wird und das Token abgelaufen ist, wird das gespeicherte Aktualisierungstoken verwendet, um ein neues Zugriffstoken abzurufen, und der API-Aufruf wird wiederholt.

Der Autorisierungsbereich des Benutzers, der in den Claims des Zugriffstokens gespeichert ist, wird mit der Funktion `getPermissions` abgerufen und im übergeordneten Element `GrampsJs` verwendet, um die booleschen Eigenschaften `canAdd`, `canEdit`, `canManageUsers` zu setzen, die an untergeordnete Elemente weitergegeben werden, um autorisierungsspezifische Funktionen zu implementieren.
