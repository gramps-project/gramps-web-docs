---
title: Arquitectura
description: 'Arquitectura del frontend de Gramps Web: componentes web, flujo de datos y autenticación.'
---

## Componentes

El frontend está construido con componentes web. Estos se definen en los archivos Javascript del directorio `src`.

Normalmente, cada archivo define un componente, comenzando con
```javascript
class GrampsjsSomeElement extends LitElement
```
y terminando con
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
que define el nuevo elemento HTML `grampsjs-some-element`, que puede utilizarse en otras partes.

El punto de entrada principal, incluido en `index.html` , es el elemento `gramps-js` definido en `GrampsJs.js`. Este contiene la definición de todas las páginas individuales (que simplemente corresponden a elementos que se muestran u ocultan según la ruta/URL), el menú y el enrutamiento.

Los componentes del directorio `src/views` suelen corresponder a componentes de página completa que obtienen datos del backend (por ejemplo, la vista de lista de personas), mientras que los componentes de `src/components` suelen ser bloques de construcción más pequeños utilizados dentro de las vistas, que reciben sus datos mediante atributos proporcionados por su elemento principal. Sin embargo, esta separación no es estricta.

## Flujo de datos

Los datos se intercambian con el backend/API mediante los métodos `apiGet`, `apiPut` y `apiPost` de `src/api.js`, que se encargan automáticamente de la autenticación.

Los datos se pasan de los componentes principales a los componentes secundarios mediante propiedades (consulta, por ejemplo, la [documentación de Lit](https://lit.dev/docs/components/properties/)).

Cuando es necesario devolver datos de un componente secundario a un componente principal, se utilizan eventos personalizados, que pueden activarse con la función `fireEvent` de `src/api.js` y escucharse mediante la sintaxis `@` de Lit [(documentación)](https://lit.dev/docs/components/events/).

## Autenticación

El token de actualización y el token de autenticación se almacenan en el almacenamiento local del navegador. Cada vez que se realiza una llamada a la API y el token ha caducado, el token de actualización almacenado se utiliza para obtener un nuevo token de acceso y se repite la llamada a la API.

El ámbito de autorización del usuario, que se almacena en las declaraciones del token de acceso, se obtiene con la función `getPermissions` y se utiliza en el elemento de nivel superior `GrampsJs` para establecer las propiedades booleanas `canAdd`, `canEdit`, `canManageUsers`, que se transmiten a los elementos secundarios para implementar funcionalidades específicas de autorización.
