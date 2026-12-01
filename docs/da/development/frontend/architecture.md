---
title: Arkitektur
description: 'Arkitekturen bag Gramps Web-frontendet: webkomponenter, dataflow og godkendelse.'
---

## Komponenter

Frontendet er bygget af webkomponenter. De er defineret i Javascript-filerne i mappen `src`.

Typisk definerer hver fil én komponent, der starter med
```javascript
class GrampsjsSomeElement extends LitElement
```
og slutter med
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
som definerer det nye HTML-element `grampsjs-some-element`, der kan bruges andre steder.

Det primære entrypoint, som inkluderes i `index.html` , er elementet `gramps-js`, der er defineret i `GrampsJs.js`. Det indeholder definitionen af alle individuelle sider (som ganske enkelt svarer til elementer, der vises eller skjules baseret på ruten/URL'en), menuen og routing.

Komponenterne i mappen `src/views` svarer normalt til komponenter, der fylder en hel side, og som henter data fra backend'en (f.eks. visningen med personlisten), mens komponenter i `src/components` normalt er mindre byggesten, der bruges inde i visningerne, og som får deres data fra attributter, der leveres af deres overordnede element. Denne opdeling er dog ikke streng.

## Dataflow

Data udveksles med backend'en/API'et via metoderne `apiGet`, `apiPut` og `apiPost` i `src/api.js`, som automatisk håndterer godkendelse.

Data sendes fra overordnede komponenter til underordnede komponenter via egenskaber (se f.eks. [Lit-dokumentationen](https://lit.dev/docs/components/properties/)).

Når data skal sendes tilbage fra en underordnet komponent til en overordnet komponent, bruges brugerdefinerede hændelser, som kan udløses med funktionen `fireEvent` i `src/api.js` og lyttes til ved hjælp af Lits `@`-syntaks [(dokumentation)](https://lit.dev/docs/components/events/).

## Godkendelse

Refresh-tokenet og godkendelsestokenet gemmes i browserens lokale lager. Hver gang der foretages et API-kald, og tokenet er udløbet, bruges det gemte refresh-token til at hente et nyt adgangstoken, hvorefter API-kaldet gentages.

Brugerens autorisationsomfang, som gemmes i adgangstokenets claims, hentes med funktionen `getPermissions` og bruges i elementet `GrampsJs` på øverste niveau til at angive de booleske egenskaber `canAdd`, `canEdit`, `canManageUsers`, som føres videre til underordnede elementer for at implementere funktionalitetsspecifik autorisation.
