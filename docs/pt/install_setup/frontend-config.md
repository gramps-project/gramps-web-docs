---
title: Personalizando o frontend
---

O frontend do Gramps Web é uma aplicação Javascript implantada como um conjunto de arquivos estáticos HTML, CSS e Javascript. Normalmente, nenhuma configuração especial é necessária para o frontend. No entanto, alguns comportamentos podem ser alterados definindo as opções apropriadas no arquivo `config.js` na raiz da distribuição.

O arquivo deve ter a seguinte estrutura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

As seguintes chaves de opção estão disponíveis.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Se for true, oculta o link de DNA na barra de navegação.
`hideRegisterLink` | boolean | Se for true, oculta o link de registro na página de login. Isso deve ser usado para implantações com várias árvores. Isso apenas oculta o link; para impedir o registro, defina `REGISTRATION_DISABLED` na [configuração do servidor](../configuration/), que, desde o Gramps Web API 3.26, também oculta o link.
`loginRedirect` | string | URL para a qual redirecionar quando você não estiver conectado e navegar para qualquer página diferente de "login" ou "register"
`mapBaseStyleLight` | string | URL do estilo MapLibre para o mapa base no tema claro (padrão: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL do estilo MapLibre para o mapa base no tema escuro (padrão: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL do estilo MapLibre para a sobreposição do OpenHistoricalMap (padrão: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Se for false, remove a camada de [edifícios do Wikidata](../../user-guide/map/#wikidata-buildings) do mapa (padrão: true)
