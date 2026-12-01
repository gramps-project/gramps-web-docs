---
title: 后端开发环境设置
description: 如何使用 Docker、VS Code 和开发容器为 Gramps Web API 设置开发环境，以及如何运行任务和进行调试。
---

本页面列出了开始开发 [Gramps Web API](https://github.com/gramps-project/gramps-web-api/)（Gramps Web 的后端（服务器组件））所需的步骤。


## 先决条件

推荐的开发设置使用带有开发容器的 Visual Studio Code。这种方式将创建一个预配置的开发环境，其中包含您所需的所有工具。要开始使用，您需要以下工具：

- [Docker](https://docs.docker.com/get-docker/)
- 已安装 [Dev Containers 扩展](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)的 [Visual Studio Code](https://code.visualstudio.com/)
- [Git](https://git-scm.com)

您可以使用 Linux、macOS 或 Windows 作为操作系统。


## 开始使用

1. 打开 [Gramps Web API 仓库](https://github.com/gramps-project/gramps-web-api)，然后点击“fork”
2. 使用 Git 将您 fork 的仓库克隆到本地计算机
3. 在 Visual Studio Code 中打开克隆的仓库。当系统提示时，选择“Reopen in Container”，或者手动打开命令面板（Ctrl+Shift+P 或 Cmd+Shift+P），然后选择“Dev Containers: Rebuild and Reopen in Container”。
4. 等待开发容器构建并启动。这可能需要几分钟，尤其是第一次启动时。

    **开发容器成功构建后，该命令将返回：**

    `Successfully installed gramps-webapi-x.x.x.`

    :::note
    在 Visual Studio Code 中重新构建容器：

    - 如果您位于容器中，请使用“Rebuild in container”命令面板命令。

    - 如果您位于文件夹视图中（即不在容器中），请使用“Rebuild and Reopen in Container”命令面板命令。
    :::

## 任务

如果您只修改后端代码，则不一定需要启动 Web 服务器——单元测试使用 Flask 测试客户端，可以在不运行服务器的情况下模拟向 API 发出的请求。

但是，在以下情况下运行服务器会很有用：

- 您希望使用真实的 HTTP 请求试用您的更改（请参阅[手动查询](../queries/)），
- 您希望预览更改对完整 Gramps Web 应用程序的影响，或者
- 您还希望同时修改前端（请参阅[前端开发环境设置](../../frontend/setup/)）。

通过预定义的任务，在开发容器中运行服务器更加简单。您可以从命令面板（Ctrl+Shift+P 或 Cmd+Shift+P）运行这些任务：选择“Tasks: Run Task”，然后选择以下任务之一：
- “Serve Web API” - 在端口 5555 上启动启用调试日志记录的 Flask 开发服务器
- “Start Celery worker” - 启动 Celery worker 以处理后台任务。


## 调试

调试有时可能很有挑战性，尤其是在尝试跟踪复杂行为或识别细微问题时。为了简化此过程，您可以直接在 Visual Studio Code 中调试正在运行的 API 实例和单个测试用例。

### 调试 Gramps Web API

要调试正在运行的 API：

1. 打开 Visual Studio Code，然后转到 **Run and Debug** 视图。  
2. 从下拉菜单中选择 **“Web API”** 配置。  
3. 开始调试。  
4. 当您向后端发送请求时（无论是手动发送，还是通过 Gramps Web GUI 发送），执行将在您于代码中设置的任意断点处暂停。  
   这样您就可以检查变量、控制流以及其他运行时详细信息。

### 调试测试用例

要调试特定的测试用例：

1. 打开您要调试的测试文件（例如 `test_people.py`）。  
2. 在 Visual Studio Code 中打开 **Run and Debug** 视图。  
3. 选择 **“Current Test File”** 配置。  
4. 开始调试——执行将在该测试文件中设置的任意断点处停止。  

此设置可以让您逐步执行测试逻辑、检查变量值，并更好地了解测试失败或意外结果的原因。
