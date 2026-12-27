---
title: 自定义前端
description: 如何通过 config.js 文件中的选项更改 Gramps Web 前端的行为。
---

Gramps Web 前端是一个以一组静态 HTML、CSS 和 Javascript 文件形式部署的应用程序。通常，前端不需要特殊配置。不过，您可以通过在分发包根目录的 `config.js` 文件中设置相应选项来更改某些行为。

该文件应具有以下结构：

```javascript
window.grampsjsConfig = {
    option: value
}
```

使用[基于 Docker Compose 的设置](../deployment/)时，请在 `docker-compose.yml` 旁边创建 `config.js` 文件。然后将下面最后一行添加到 `grampsweb:` 块的 `volumes:` 中，以挂载该文件：

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

运行 `docker compose up -d` 以应用更改。请在执行此操作前创建该文件：如果文件不存在，Docker 会改为创建一个同名目录。如果您之后编辑了该文件，请运行 `docker compose restart grampsweb`。

以下是可用的选项键。

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | 如果为 true，则隐藏导航栏中的 DNA 链接。
`hideRegisterLink` | boolean | 如果为 true，则隐藏登录页面上的注册链接。多树部署应使用此选项。它只会隐藏链接；如需禁止注册，请在[服务器配置](../configuration/)中设置 `REGISTRATION_DISABLED`。从 Gramps Web API 3.26 开始，该设置也会隐藏链接。
`loginRedirect` | string | 未登录时访问除“login”或“register”之外的任何页面后要重定向到的 URL
`mapBaseStyleLight` | string | 浅色主题下底图的 MapLibre 样式 URL（默认值：`https://tiles.openfreemap.org/styles/liberty`）
`mapBaseStyleDark` | string | 深色主题下底图的 MapLibre 样式 URL（默认值：`https://tiles.openfreemap.org/styles/dark`）
`mapOhmStyle` | string | OpenHistoricalMap 叠加层的 MapLibre 样式 URL（默认值：`https://www.openhistoricalmap.org/map-styles/main/main.json`）
`mapWikidata` | boolean | 如果为 false，则从地图中移除 [Wikidata 建筑物](../../user-guide/map/#wikidata-buildings)图层（默认值：true）
`pluginDevUrl` | string | 在[插件开发](../../development/plugins/)期间要加载的插件地址。仅接受本地地址。
`pluginMirrors` | array | 可安装插件的网站（默认值：`https://plugins.grampsweb.org`），请参阅[下文](#plugins)
`pluginsEnabled` | boolean | 如果为 true，树所有者可以安装[插件](../../administration/plugins/)（默认值：false）

## 插件

如需让树所有者安装[插件](../../administration/plugins/)，请设置 `pluginsEnabled`：

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true
}
```

插件从 `https://plugins.grampsweb.org` 安装。如需使用[其他镜像](../../development/plugins/#host-your-own-plugins)，请设置 `pluginMirrors`。它会替换默认镜像，因此如果您希望保留默认镜像，请同时列出两者：

```javascript
window.grampsjsConfig = {
    pluginsEnabled: true,
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

只有通过 HTTPS 或在 `localhost` 上提供 Gramps Web 时，插件才会加载。如果您的 Web 服务器发送内容安全策略，则该策略必须允许 `script-src` 中的 `blob:` 以及 `connect-src` 中的镜像地址。
