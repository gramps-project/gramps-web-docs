---
title: 同步 Gramps Web 与 Gramps Desktop
description: '如何使用 Gramps Web Sync 插件保持 Gramps Desktop 和 Gramps Web 同步：安装、使用和故障排除。'
---

*Gramps Web Sync* 是 Gramps 的一个插件，可将您桌面计算机上的 Gramps 数据库与 Gramps Web（包括媒体文件）同步。任一端所做的更改都会传递到另一端，因此您可以在本地和 Web 上处理同一棵家谱。

与任何同步工具一样，它不是备份工具：如果您在一端删除某项内容，另一端也会将其删除。请定期以 Gramps XML 格式备份您的家谱。

## 安装

该插件需要运行在 Python 3.10 或更高版本上的 Gramps 6.0。它已包含在 Gramps Desktop 中，您可以[按通常方式安装](https://www.gramps-project.org/wiki/index.php/5.2_Addons#Installing_Addons_in_Gramps)。本文档介绍的是该插件的最新版本；如有需要，请使用 Gramps 插件管理器更新它。

您的桌面端和服务器必须运行相同版本的 Gramps。版本格式为 `MAJOR.MINOR.PATCH`，其中 `MAJOR` 和 `MINOR` 必须匹配。有关如何查看服务器运行的 Gramps 版本，请参阅[获取帮助](../../help/help/)。

### 服务器要求

插件连接到服务器后，会立即检查服务器的以下两项要求，此时尚未下载任何内容；如果任一要求不满足，插件会显示消息并停止：

- **Gramps Web API 3.x。** 此版本面向 Gramps 6.0，可与 Gramps Web API 3 配合使用。较旧的服务器需要更新；运行*更新* API 主版本的服务器需要更新版本的 Gramps，而不是更新插件，因为每个 Gramps 发布系列都对应一个 API 版本。您可以在 Gramps Web 的 *Settings ▸ System Information* 中查看服务器版本。
- **后台任务队列。** 更改会作为后台任务应用到服务器。如果没有任务队列，该操作将同步运行，并会在任何实际的家谱上超时。

要将更改应用到远程数据库，您需要拥有 editor、owner 或 administrator 角色的账户。

### 保持登录状态（可选）

请安装 `keyring`（例如 `sudo apt install python3-keyring` 或 `sudo dnf install python3-keyring`），这样插件就可以保持您的登录状态，详见[连接](#connecting)。在 macOS 上无需执行此操作，因为插件使用 macOS 钥匙串。如果无法使用密钥环，插件会告知您，并在不使用它的情况下继续运行——您只需每次输入密码。

在 Gramps **Snap** 软件包中，由于受限环境，系统密钥环会被阻止，直到您连接一次该接口。插件检测到此情况时会显示以下命令：

```bash
snap connect gramps:password-manager-service
```

在许多 Gnome 桌面配置中，[python keyring 中的一个错误](https://github.com/jaraco/keyring/issues/496)意味着您必须创建配置文件 `~/.config/python_keyring/keyringrc.cfg`，内容如下：

```ini
[backend]
default-keyring=keyring.backends.SecretService.Keyring
```

## 使用

在 Gramps 中，您可以通过 *Tools ▸ Family Tree Processing ▸ Gramps&nbsp;Web&nbsp;Sync* 使用该插件。确认关于撤销历史记录将被丢弃的警告对话框后，同步窗口会打开。在您明确确认之前，不会对本地家谱或服务器应用任何更改。

窗口顶部的一栏会显示您正在同步的家谱、所属账户和地址，以及上次同步时间。底部会显示插件版本和服务器 Web API 版本，这些信息在报告问题时很有用。

### 连接

如果您以前同步过此家谱并保持了登录状态，插件打开后会立即连接并直接开始比较。否则，插件会要求您输入 Gramps Web 实例的基础 URL（示例：`https://mygrampsweb.com/`）、用户名和密码。

URL 和用户名会以纯文本形式存储在您的 Gramps 用户目录中。如果您勾选了 **Stay signed in**，插件不会存储您的密码：它会为此计算机创建一个同步令牌，名称为“Gramps Web Sync on”后加计算机名称，并将其存储在系统密码管理器中。该令牌只能读取和更改家谱，无法访问您的账户。您可以在 Gramps Web 的 [*User Settings ▸ Access tokens*](../../user-guide/settings/) 中查看并撤销该令牌，例如在笔记本电脑丢失时；之后插件会再次要求您输入密码。重新登录会替换此计算机之前的令牌。早于 Gramps Web API 3.23 的服务器没有同步令牌，因此会改为存储密码。取消勾选 **Stay signed in** 会移除为该服务器存储的信息。如果您输入的地址以 `http://` 而不是 `https://` 开头，插件会在您输入时发出警告，因为您的密码将以明文形式发送。

您同步的每台服务器都会单独存储，并分别记录上次同步时间，因此您可以在两台服务器之间切换，而不会影响其中任何一台。每个条目还会记录上次从哪个本地家谱进行同步。只有当该家谱与您当前打开的家谱匹配时，插件才会自动连接；否则它会显示连接详细信息，并等待您按下 *Connect*。

在未进行写入时，您可以执行以下两项操作：

- **Change server…**，位于顶部栏中，可返回连接详细信息，让您将此家谱指向其他服务器。如果比较正在进行，该操作会中断比较，而不会让您等待其完成。
- **Forget this server**，位于连接面板中，会移除存储的地址、用户名和同步令牌或密码，以及此家谱上次同步时间的记录。下一次同步会从头开始比较两棵家谱。同步令牌在服务器上仍然有效，直到您在 Gramps Web 的 *User Settings ▸ Access tokens* 中撤销它。

### 查看更改

插件会比较本地数据库和远程数据库，并按将要更改的数据库分组显示拟执行的操作：

```
▾ Will change on this computer (7 objects)
    ▾ Add 3 objects
        Person   John Smith        I0123
    ▾ Update 4 objects
        …
▾ Will change on the server (5 objects)
    …
```

每一行都会标出对象，因此您可以知道受影响的是谁或什么，而不只是看到 Gramps ID。如果将要删除任何内容，列表上方的注释会说明对象数量以及将在哪一端删除。

要查看某个对象为何被列为更新或合并，请选择该对象。列表下方的表格会显示本机版本与服务器版本之间存在差异的字段。较长的值会在此处缩短；**Copy differences** 会完整复制这些值，例如您可以将其粘贴到论坛中询问相关问题。

按下 **Apply** 以执行列表所描述的操作。

同步窗口不会阻塞 Gramps 的其他部分，因此列表打开时您仍可继续工作。如果您在此期间编辑了受影响的对象，插件会在您按下 Apply 时检测到这一点，不做任何更改便停止，并要求您重新比较。

#### 同步模式

同步模式位于更改列表上方。更改同步模式会重新生成列表，因为模式决定每个差异将如何处理。

- **Bidirectional synchronization**（默认）– 合并两端的更改。在两端都编辑过的对象会被合并。如果两端添加了具有相同 Gramps ID 的不同对象，则在此计算机上添加的对象会获得新的 ID。
- **Reset the server to match this computer** – 使服务器与此计算机匹配。仅在服务器上更改的所有内容都会被丢弃。
- **Reset this computer to match the server** – 使此计算机与服务器匹配。仅在此处更改的所有内容都会被丢弃。

1.5 之前版本中提供的 **merge** 模式已被移除。它与双向同步的唯一区别，是会恢复在一端删除的对象，而不是传播删除操作。如果您依赖此模式，请使用双向同步，并从备份中恢复您想要保留的内容。

### 媒体文件

媒体文件作为同一确认操作的一部分进行处理，而不是单独执行。如果有文件需要传输，列表下方的复选框会提供移动这些文件的选项：

```
[x] Also transfer 12 media files (4 to download, 8 to upload)
```

取消勾选该选项，可在不处理文件的情况下同步对象更改。

两端都缺失的文件会单独列出，因为无法对其执行任何操作：

```
2 media files are missing on both sides and cannot be transferred.
```

媒体文件同步有两个限制：

- 如果本地文件的校验和与 Gramps 数据库中存储的校验和不同（例如，在添加到 Gramps 后编辑过的 Word 文件可能出现这种情况），上传将失败并显示错误消息。
- 该工具不会验证所有本地文件的完整性。如果某个文件存在于媒体对象所存储的路径下，但与服务器上的文件不同，该工具将无法检测到。请使用 Media Verify Addon 查找校验和不正确的文件。

### 如果同步失败

如果同步在中途失败——例如连接断开——插件会报告已经应用的内容，并提供 **Try again**，该操作会从失败的步骤继续，而不是重新开始。已下载的远程家谱副本会被保留，因此重试时不会再次下载和比较它。

失败的技术详细信息位于 *Details* 展开区域中，并提供一个按钮，供您复制这些信息以提交错误报告。

## 故障排除

**意外更改。** 如果插件建议删除数量惊人的内容，请先检查顶部栏：它会显示您即将写入的服务器上的家谱名称。将一棵家谱与存放着*另一棵*家谱的服务器进行同步，正是造成此现象的原因。

如果许多您未编辑过的对象被列为两端都已更改，请[选择其中一个](#reviewing-the-changes)查看差异。差异可能很难在其他地方发现，例如 Gramps ID 格式不同（一端为 `N0850`，另一端为 `N00850`），或存在换行符等不可见字符。如果您应用更改，合并后的对象将保留服务器上的 Gramps ID。

否则，您未预期的差异可能源于某个数据库中的不一致，或者计算机与服务器之间的时钟不同步。请检查两端时钟是否设置正确（时区并不重要，因为工具使用 Unix 时间戳），并在本地数据库上运行检查和修复工具。作为最后手段，请将本地数据库导出为 Gramps XML，然后将其重新导入一个新的空数据库。这是无损操作，但可以确保所有数据都以一致的方式存储。

**媒体文件错误。** 上传失败通常是由于磁盘中文件的校验和与本地 Gramps 数据库中的校验和不匹配，这种情况常见于在 Gramps 外部编辑过的办公文档等可编辑文件。请使用 Gramps Media Verify Addon 更正校验和。

**权限错误。** 请检查您的 Gramps Web 用户账户角色：只有编辑者、所有者和管理员可以将更改应用到远程数据库。

### 请求帮助

如果上述内容都无法解决问题，请在 [Gramps 论坛的 Gramps Web 类别](https://gramps.discourse.group/c/gramps-web/28)发帖向社区求助。请提供：

- Gramps Web Sync 插件的版本，该版本显示在同步窗口底部服务器 Web API 版本旁边（并请使用最新发布的版本）
- 您正在使用的 Gramps Desktop 版本
- Gramps Web 的版本信息，可在 *Settings ▸ System Information* 中找到
- 有关您的 Gramps Web 安装方式的任何详细信息（自行托管、Grampshub 等）
- Gramps Web 服务器日志的输出（如果您可以访问这些日志；使用 Docker 时：`docker compose logs --tail 100 grampsweb` 和 `docker compose logs --tail 100 grampsweb-celery`）

如果有人要求您提供调试日志，请使用启用调试日志的方式从[命令行](https://gramps-project.org/wiki/index.php/Gramps_5.2_Wiki_Manual_-_Command_Line)启动 Gramps，然后重现问题：

```bash
gramps --debug grampswebsync
```

## 背景：插件的工作方式

该插件旨在使本地 Gramps 数据库与远程 Gramps Web 数据库保持同步，同时允许本地和远程进行更改（协作编辑）。

它**不适合**

- 与并非本地数据库的直接衍生版本（从数据库副本或 Gramps XML 导出/导入开始）的数据库同步；
- 合并两端都有大量更改且需要手动处理的两个数据库。为此请使用出色的 [Import Merge Tool](https://www.gramps-project.org/wiki/index.php/Import_Merge_Tool)。

其工作原理很简单：

- 比较本地数据库和远程数据库。
- 如果存在任何差异，则检查最后一个相同对象的时间戳，将其称为 **t**。
- 如果某个对象在 **t** 之后更改，并且只存在于一个数据库中，则将其同步到两个数据库（假定为新对象）。
- 如果某个对象在 **t** 之前最后一次更改，并且在一个数据库中缺失，则在两个数据库中将其删除（假定为已删除对象）。
- 如果某个对象不同，但只有一个数据库中的对象在 **t** 之后发生更改，则将其同步到另一个数据库（假定为已修改对象）。
- 如果某个对象不同，并且两个数据库中的对象都在 **t** 之后发生更改，则将它们合并（假定为冲突性修改）。

每台服务器上次成功同步的时间也会分别记录，并在该时间晚于最新相同对象的时间时，将其用作 **t**。

该算法简单而稳健，因为它不需要跟踪同步历史记录。不过，在您*经常同步*时，它的效果最佳。
