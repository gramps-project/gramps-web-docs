---
title: Personalizando o frontend
description: Como alterar o comportamento do frontend do Gramps Web com opções no arquivo config.js.
---

O frontend do Gramps Web é uma aplicação Javascript implantada como um conjunto de arquivos HTML, CSS e Javascript estáticos. Normalmente, nenhuma configuração especial é necessária para o frontend. No entanto, alguns comportamentos podem ser alterados definindo as opções apropriadas no arquivo `config.js` na raiz da distribuição.

O arquivo deve ter a seguinte estrutura:

```javascript
window.grampsjsConfig = {
    option: value
}
```

Com a [configuração baseada em Docker Compose](../deployment/), crie o arquivo `config.js` ao lado do seu `docker-compose.yml`. Em seguida, monte-o adicionando a última linha abaixo a `volumes:` do bloco `grampsweb:`:

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

Execute `docker compose up -d` para aplicar a alteração. Crie o arquivo antes de fazer isso: se ele não existir, o Docker criará um diretório com esse nome. Se você editar o arquivo posteriormente, execute `docker compose restart grampsweb`.

As seguintes chaves de opção existem.

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | Se true, oculta o link de DNA na barra de navegação.
`hideRegisterLink` | boolean | Se true, oculta o link de registro na página de login. Isso deve ser usado em implantações com várias árvores. Isso apenas oculta o link; para impedir o registro, defina `REGISTRATION_DISABLED` na [configuração do servidor](../configuration/), que, desde o Gramps Web API 3.26, também oculta o link.
`loginRedirect` | string | URL para a qual redirecionar quando você não estiver conectado e navegar para qualquer página diferente de "login" ou "register"
`mapBaseStyleLight` | string | URL do estilo MapLibre para o mapa base no tema claro (padrão: `https://tiles.openfreemap.org/styles/liberty`)
`mapBaseStyleDark` | string | URL do estilo MapLibre para o mapa base no tema escuro (padrão: `https://tiles.openfreemap.org/styles/dark`)
`mapOhmStyle` | string | URL do estilo MapLibre para a sobreposição do OpenHistoricalMap (padrão: `https://www.openhistoricalmap.org/map-styles/main/main.json`)
`mapWikidata` | boolean | Se false, remove a camada de [edifícios do Wikidata](../../user-guide/map/#wikidata-buildings) do mapa (padrão: true)
`pluginDevUrl` | string | Endereço de um plugin a ser carregado durante o [desenvolvimento de plugins](../../development/plugins/). Apenas endereços locais são aceitos.
`pluginMirrors` | array | Sites a partir dos quais os plugins podem ser instalados (padrão: `https://plugins.grampsweb.org`), veja [abaixo](#plugins)
`pluginsEnabled` | boolean | Se false, nenhum [plugin](../../administration/plugins/) pode ser instalado ou carregado (padrão: true)

## Plugins

Os proprietários de árvores podem instalar [plugins](../../administration/plugins/), e cada usuário decide se deseja carregá-los. Para desativar os plugins em todo o servidor, defina `pluginsEnabled` como `false`:

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

Os plugins são instalados a partir de `https://plugins.grampsweb.org`. Para usar [outro espelho](../../development/plugins/#host-your-own-plugins), defina `pluginMirrors`. Ele substitui o padrão; portanto, liste ambos se quiser mantê-lo:

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

Os plugins só são carregados se o Gramps Web for servido por HTTPS ou em `localhost`. Se o seu servidor web enviar uma Política de Segurança de Conteúdo, ela deverá permitir `blob:` em `script-src` e os endereços dos espelhos em `connect-src`.
