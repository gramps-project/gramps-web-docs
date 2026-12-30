---
title: 在本地试用
description: 如何使用一条 Docker 命令在您自己的计算机上试用 Gramps Web。
---

要在您的本地计算机（Linux、Mac 或 Windows）上试用 Gramps Web，同时不影响您的 Gramps Desktop 安装，您可以使用以下命令通过 Docker 运行：

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new ghcr.io/gramps-project/grampsweb:latest
```

这将使一个新的空 Gramps Web 实例可通过 [http://localhost:5055](http://localhost:5055) 访问，您可以在其中创建管理员用户并导入 Gramps XML 文件。

:::note
此简单设置仅用于试用 Gramps Web，不支持用于生产环境。
由于它不允许在单独的进程中运行长时间任务，因此在首次运行助手中导入较大的 Gramps XML 文件时可能会因超时而失败。
:::

要使用您计算机上的媒体文件，您可以将 Gramps 媒体文件夹挂载到容器中，命令如下：

```bash
docker run -p "5055:5000" -e GRAMPSWEB_TREE=new \
  -v /path/to/my/gramps_media_folder:/app/media \
  ghcr.io/gramps-project/grampsweb:latest
```

请注意，重启容器时，您对数据库所做的更改不会持久保存。要正确设置 Gramps Web，请继续阅读[部署](../deployment/)相关内容。
