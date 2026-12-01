---
title: 自定义前端
description: 如何通过 config.js 文件中的选项更改 Gramps Web 前端的行为。
---

Gramps Web 前端是一个 JavaScript 应用程序，以一组静态 HTML、CSS 和 JavaScript 文件的形式部署。通常，前端无需进行特殊配置。不过，您可以通过在分发包根目录下的 `config.js` 文件中设置适当的选项来更改某些行为。

该文件应具有以下结构：

```javascript
window.grampsjsConfig = {
    option: value
}
```

可用的选项键如下。

Key |Type | Description 
----|-----|-----------
`hideDNALink` | boolean | 如果为 true，则隐藏导航栏中的 DNA 链接。
`hideRegisterLink` | boolean | 如果为 true，则隐藏登录页面上的注册链接。此选项应在多树部署中使用。它只会隐藏链接；若要禁止注册，请在[服务器配置](../configuration/)中设置 `REGISTRATION_DISABLED`。从 Gramps Web API 3.26 开始，该设置也会隐藏此链接。
`loginRedirect` | string | 当您未登录并导航到除 "login" 或 "register" 之外的任何页面时要重定向到的 URL
`mapBaseStyleLight` | string | 浅色主题下基础地图的 MapLibre 样式 URL（默认值：`https://tiles.openfreemap.org/styles/liberty`）
`mapBaseStyleDark` | string | 深色主题下基础地图的 MapLibre 样式 URL（默认值：`https://tiles.openfreemap.org/styles/dark`）
`mapOhmStyle` | string | OpenHistoricalMap 覆盖层的 MapLibre 样式 URL（默认值：`https://www.openhistoricalmap.org/map-styles/main/main.json`）
`mapWikidata` | boolean | 如果为 false，则从地图中移除 [Wikidata 建筑物](../../user-guide/map/#wikidata-buildings)图层（默认值：true）
