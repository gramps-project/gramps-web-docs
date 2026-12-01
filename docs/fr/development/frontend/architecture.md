---
title: Architecture
description: 'Architecture du frontend de Gramps Web : composants web, flux de données et authentification.'
---

## Composants

Le frontend est construit à partir de composants web. Ils sont définis dans les fichiers JavaScript du répertoire `src`.

Généralement, chaque fichier définit un composant, en commençant par
```javascript
class GrampsjsSomeElement extends LitElement
```
et en se terminant par
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
qui définit le nouvel élément HTML `grampsjs-some-element` pouvant être utilisé ailleurs.

Le point d’entrée principal, inclus dans `index.html` , est l’élément `gramps-js` défini dans `GrampsJs.js`. Celui-ci contient la définition de toutes les pages individuelles (qui correspondent simplement à des éléments affichés ou masqués en fonction de la route/URL), du menu et du routage.

Les composants du répertoire `src/views` correspondent généralement à des composants pleine page qui récupèrent les données depuis le backend (par exemple, la vue de la liste des personnes), tandis que les composants de `src/components` sont généralement des éléments de construction plus petits utilisés dans les vues, qui obtiennent leurs données à partir des attributs fournis par leur élément parent. Toutefois, cette séparation n’est pas stricte.

## Flux de données

Les données sont échangées avec le backend/API via les méthodes `apiGet`, `apiPut` et `apiPost` de `src/api.js`, qui prennent automatiquement en charge l’authentification.

Les données sont transmises des composants parents aux composants enfants via des propriétés (voir par exemple la [documentation de Lit](https://lit.dev/docs/components/properties/)).

Lorsque des données doivent être renvoyées d’un composant enfant à un composant parent, des événements personnalisés sont utilisés. Ils peuvent être déclenchés avec la fonction `fireEvent` de `src/api.js` et écoutés à l’aide de la syntaxe `@` de Lit [(documentation)](https://lit.dev/docs/components/events/).

## Authentification

Le jeton d’actualisation et le jeton d’authentification sont stockés dans le stockage local du navigateur. Chaque fois qu’un appel à l’API est effectué et que le jeton a expiré, le jeton d’actualisation stocké est utilisé pour récupérer un nouveau jeton d’accès, puis l’appel à l’API est répété.

La portée d’autorisation de l’utilisateur, qui est stockée dans les revendications du jeton d’accès, est obtenue avec la fonction `getPermissions` et utilisée dans l’élément de niveau supérieur `GrampsJs` pour définir les propriétés booléennes `canAdd`, `canEdit`, `canManageUsers`, qui sont transmises aux éléments enfants afin d’implémenter les fonctionnalités spécifiques à l’autorisation.
