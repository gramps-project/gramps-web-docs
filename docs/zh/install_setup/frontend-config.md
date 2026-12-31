---
title: 自定义前端
description: 如何通过 config.js 文件中的选项更改 Gramps Web 前端的行为。
---

Gramps Web 前端是一个 Javascript 应用程序，以一组静态 HTML、CSS 和 Javascript 文件的形式部署。通常，前端不需要特殊配置。但是，您可以通过在分发包根目录的 `config.js` 文件中设置适当的选项来更改某些行为。

该文件应具有以下结构：

```javascript
window.grampsjsConfig = {
    option: value
}
```

使用[基于 Docker Compose 的设置](../deployment/)时，请在 `docker-compose.yml` 旁边创建 `config.js` 文件。然后，将下面的最后一行添加到 `grampsweb:` 块的 `volumes:` 中，以挂载该文件：

```yaml
services:
  grampsweb: &grampsweb
    # ...
    volumes:
      # ... keep the existing entries
      - ./config.js:/app/static/config.js:ro
```

运行 `docker compose up -d` 以应用更改。请在执行此操作前创建该文件：如果文件不存在，Docker 会改为创建一个同名目录。如果您稍后编辑该文件，请运行 `docker compose restart grampsweb`。

现有以下选项键。

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | 如果为 true，则隐藏导航栏上的 DNA 链接。
`hideRegisterLink` | boolean | 如果为 true，则隐藏登录页面上的注册链接。多树部署应使用此选项。此选项只会隐藏链接；若要禁止注册，请在[服务器配置](../configuration/)中设置 `REGISTRATION_DISABLED`。从 Gramps Web API 3.26 起，该设置也会隐藏链接。
`loginRedirect` | string | 未登录时访问除“login”或“register”之外的任何页面时要重定向到的 URL
`mapBaseStyleLight` | string | 浅色主题下基础地图的 MapLibre 样式 URL（默认值：`https://tiles.openfreemap.org/styles/liberty`）
`mapBaseStyleDark` | string | 深色主题下基础地图的 MapLibre 样式 URL（默认值：`https://tiles.openfreemap.org/styles/dark`）
`mapOhmStyle` | string | OpenHistoricalMap 叠加层的 MapLibre 样式 URL（默认值：`https://www.openhistoricalmap.org/map-styles/main/main.json`）
`mapWikidata` | boolean | 如果为 false，则从地图中移除 [Wikidata 建筑物](../../user-guide/map/#wikidata-buildings)图层（默认值：true）
`pluginDevUrl` | string | 在[插件开发](../../development/plugins/)期间要加载的插件地址。仅接受本地地址。
`pluginMirrors` | array | 可以安装插件的网站（默认值：`https://plugins.grampsweb.org`），请参阅[下文](#plugins)
`pluginsEnabled` | boolean | 如果为 false，则无法安装或加载任何[插件](../../administration/plugins/)（默认值：true）

## 插件

树所有者可以安装[插件](../../administration/plugins/)，每位用户可以决定是否加载这些插件。若要为整个服务器关闭插件，请将 `pluginsEnabled` 设置为 `false`：

```javascript
window.grampsjsConfig = {
    pluginsEnabled: false
}
```

插件从 `https://plugins.grampsweb.org` 安装。若要使用[其他镜像](../../development/plugins/#host-your-own-plugins)，请设置 `pluginMirrors`。它会替换默认镜像，因此如果您希望保留默认镜像，请同时列出两者：

```javascript
window.grampsjsConfig = {
    pluginMirrors: [
        {name: 'Gramps Web', url: 'https://plugins.grampsweb.org'},
        {name: 'My mirror', url: 'https://plugins.example.org'}
    ]
}
```

只有在通过 HTTPS 或在 `localhost` 上提供 Gramps Web 时，插件才会加载。如果您的 Web 服务器发送内容安全策略，则该策略必须允许 `script-src` 中的 `blob:`，以及 `connect-src` 中镜像的地址。
