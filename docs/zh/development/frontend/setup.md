---
title: 前端开发环境设置
description: 如何为 Gramps Web 前端设置开发环境并运行其开发服务器。
---

本页面介绍开始前端开发所需的步骤。 

## 前提条件

推荐的开发设置使用带有开发容器的 Visual Studio Code。此方法将创建一个预配置的开发环境，其中包含您所需的所有工具。

请参阅[后端开发环境设置](../../backend/setup/#prerequisites)，了解所需的前提条件。

## 入门

1. 打开 [Gramps Web 前端代码库](https://github.com/gramps-project/gramps-web)，然后点击“fork”
2. 使用 Git 将您 fork 的代码库克隆到本地计算机
3. 在 Visual Studio Code 中打开克隆的代码库。当系统提示时，选择“Reopen in Container”，或手动打开命令面板（Ctrl+Shift+P 或 Cmd+Shift+P），然后选择“Dev Containers: Rebuild and Reopen in Container”。
4. 等待开发容器构建并启动。这可能需要几分钟，尤其是首次启动时。


## 运行前端开发服务器

要运行前端开发服务器并在浏览器中预览您所做更改的影响，您可以使用开发容器中预定义的任务。

要使其正常工作，您首先需要启动一个 [Gramps Web API 后端](../../backend/setup/#tasks)实例。最简单的方法是使用后端开发容器，并在单独的 VS Code 窗口中[运行“Serve Web API”任务](../../backend/setup/#tasks)。

后端运行后，您可以通过命令面板（Ctrl+Shift+P 或 Cmd+Shift+P）选择“Tasks: Run Task”，然后选择“Serve Gramps Web frontend”，来运行前端开发服务器。

这将在端口 8001 上启动前端开发服务器，您可以在浏览器中通过 `http://localhost:8001` 访问它。当前端代码发生更改时，浏览器将自动重新加载，使您能够立即查看更改的影响。
