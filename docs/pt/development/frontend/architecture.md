---
title: Arquitetura
description: 'Arquitetura do frontend do Gramps Web: componentes da web, fluxo de dados e autenticação.'
---

## Componentes

O frontend é criado com componentes da web. Eles são definidos nos arquivos Javascript do diretório `src`.

Normalmente, cada arquivo define um componente, começando com
```javascript
class GrampsjsSomeElement extends LitElement
```
e terminando com
```javascript
customElements.define('grampsjs-some-element', GrampsjsSomeElement)`
```
que define o novo elemento HTML `grampsjs-some-element`, que pode ser usado em outros locais.

O principal ponto de entrada, incluído em `index.html` , é o elemento `gramps-js` definido em `GrampsJs.js`. Ele contém a definição de todas as páginas individuais (que correspondem simplesmente a elementos exibidos ou ocultos com base na rota/URL), o menu e o roteamento.

Os componentes do diretório `src/views` geralmente correspondem a componentes de página inteira que buscam dados do backend (por exemplo, a visualização da lista de pessoas), enquanto os componentes em `src/components` geralmente são blocos de construção menores usados dentro das visualizações, que obtêm seus dados de atributos fornecidos pelo elemento pai. No entanto, essa separação não é estrita.

## Fluxo de dados

Os dados são trocados com o Backend/API por meio dos métodos `apiGet`, `apiPut` e `apiPost` em `src/api.js`, que cuidam automaticamente da autenticação.

Os dados são passados dos componentes pais para os componentes filhos por meio de propriedades (consulte, por exemplo, a [documentação do Lit](https://lit.dev/docs/components/properties/)).

Quando os dados precisam ser enviados de volta de um componente filho para um componente pai, são usados eventos personalizados, que podem ser disparados com a função `fireEvent` em `src/api.js` e tratados usando a sintaxe `@` do Lit [(documentação)](https://lit.dev/docs/components/events/).

## Autenticação

O token de atualização e o token de autenticação são armazenados no armazenamento local do navegador. Sempre que uma chamada à API é feita e o token expirou, o token de atualização armazenado é usado para buscar um novo token de acesso, e a chamada à API é repetida.

O escopo de autorização do usuário, que é armazenado nas declarações do token de acesso, é obtido com a função `getPermissions` e usado no elemento de nível superior `GrampsJs` para definir as propriedades booleanas `canAdd`, `canEdit`, `canManageUsers`, que são propagadas para os elementos filhos para implementar funcionalidades específicas de autorização.
