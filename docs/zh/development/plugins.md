---
title: 开发插件
description: 如何编写、测试和发布可通过其他功能扩展 Gramps Web 的插件。
---

插件可以扩展 Gramps Web，例如添加页面、仪表板卡片、家谱图表，以及人员或地点页面上的分区，而无需更改 Gramps Web 本身。插件是一个在浏览器中运行的 JavaScript 模块，通过 [Gramps Web API](../backend/api/) 使用树，并遵循已登录用户的权限。插件无法向后端添加任何内容。

:::caution
插件 API 处于实验阶段，仍可能发生变化。
:::

## 查找相关内容

- [插件模板](https://github.com/DavidMStraub/gramps-web-plugin-template) – 用于开始开发的仓库，其中包含构建、检查以及示例页面和卡片
- [插件 SDK](https://github.com/gramps-project/gramps-web/tree/main/plugins/sdk) – 插件可以使用的所有内容的参考
- [数据录入插件](https://github.com/DavidMStraub/gramps-web-plugin-data-entry) – 完整示例
- [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) – 发布插件的位置

## 编写和测试插件

1. 从[插件模板](https://github.com/DavidMStraub/gramps-web-plugin-template)创建仓库，并按照其 README 中的说明选择一个 `key` 和名称。首次发布后无法更改 key。
2. 运行 `npm install` 和 `npm run dev`。这会在 `http://localhost:8002` 提供插件，并在每次更改时重新构建。
3. 在[本地 Gramps Web](../frontend/setup/)的 [`config.js`](../../install_setup/frontend-config/) 中设置插件地址，然后重新加载页面：

   ```javascript
   window.grampsjsConfig = {
       pluginDevUrl: 'http://localhost:8002/plugin.js'
   }
   ```

之后，Gramps Web 会在每次页面加载时加载插件，而无需安装插件。系统只接受您自己计算机上的地址。

## 发布插件

1. 确保仓库是公开的，使用 GitHub 可识别的开源许可证，并包含 `package-lock.json`。
2. 发布 GitHub release，其标签应为 `manifest.json` 中的 `version`，例如 `1.0.0` 或 `v1.0.0`。
3. 创建 pull request，将您的仓库添加到 [gramps-web-plugins](https://github.com/DavidMStraub/gramps-web-plugins) 中的 `plugins.yaml`。

维护者审核并合并后，树所有者即可安装插件，并且插件会在大约一天内出现在[插件列表](../../plugins/)中。该列表从 `manifest.json` 获取名称和描述，以及（如果有）其 `translations`，并链接到您的仓库，因此请在 README 中说明插件的功能和使用方法。

### 新版本

之后的每个 GitHub release 都会在大约一小时内发布，无需再次创建 pull request。树所有者更新时会看到其发行说明。预发布版本不会发布。

无法构建或未通过检查的 release 会被跳过，且不会再次尝试，因此请通过新的 release 修复问题。`npm run check` 会在您的计算机上运行相同的检查。

## 托管您自己的插件

例如，如果您只想在自己的服务器上提供插件，可以运行一个镜像：使用您自行选择的插件创建一个类似于 `plugins.grampsweb.org` 的站点。插件的仓库仍必须是公开的。有关如何创建镜像，请参阅 [gramps-web-plugins 的 README](https://github.com/DavidMStraub/gramps-web-plugins#running-your-own-mirror)；有关如何使用镜像，请参阅 [`pluginMirrors`](../../install_setup/frontend-config/#plugins)。
