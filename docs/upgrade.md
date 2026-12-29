# Update a plugin

[简体中文](#简体中文) · [Download by task](../README.md) · [Release assets](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.1)

| DSH Web on Windows | Which package to use |
| --- | --- |
| 0.3.0-rc.5 | Pick the package for your task in the [index](../README.md#plugin-index--插件与截图). Use version 0.4.1. |
| 0.4.0-rc.1 | Use the same downloads as on 0.3.0-rc.5. Plugins from collection v0.2.0 exclude this Host. |
| Another build | Check support before installing. Leave compatibility checks on. |

**All 100 packages use 0.4.1.** Check the version in the archive name, especially when following a community listing with a pinned download. Install only the packages you need.

1. Record enabled plugins and back up your current profile with DSH closed. Keep the old downloads in their original folder. Save each new file separately and verify [its SHA-256](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/SHA256SUMS.txt).
2. Install the matching archive on the Plugins page. For a matching CLI on the same machine, you can also run `dsh plugin --profile web add ./lx-byte-selvedge-0.4.1.tgz` from the download folder. Replace the filename as needed. Leave the archive in place while installed.
3. Check the version and selection, then restart if prompted. Open a local project and send the plugin's help command. For the reader, try `/lxread help`. Check language and previous settings. If a previous selection was off, keep it off.
4. To roll back, use the saved archive for the same plugin or retrieve it from [v0.4.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.0). Numbers 01–60 used 0.3.0 and 61–100 used 0.4.0 in that collection. Verify the checksum for that release and repeat steps 2–3. Keep a separate backup before changing Host versions.

Local relative paths resolve in the active session directory. Tools do not search other project roots automatically. Open the intended local folder if a file is missing. A job still in the foreground may be absent from the background list. Check again after it enters the background.

## 简体中文

| Windows 上的 DSH Web 版本 | 安装建议 |
| --- | --- |
| 0.3.0-rc.5 | 按[中文索引](../README.zh-CN.md)选择。安装插件 0.4.1。 |
| 0.4.0-rc.1 | 与0.3.0-rc.5共用同一套下载。合集 v0.2.0 中的旧包不支持此版宿主。 |
| 其他版本 | 先确认支持范围。请保留版本检查。 |

**全部 100 个包统一为 0.4.1。** 社区条目可能固定在旧版下载地址，升级前请检查包名末尾的版本。按需安装即可。

1. 记下已启用的插件，关闭 DSH 后备份原配置。保留旧下载文件及其位置，另存新版安装包，并核对[下载清单](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/SHA256SUMS.txt)。
2. 从插件页输入压缩包绝对路径重新安装。已装同版 CLI 时，也可在下载目录执行 `dsh plugin --profile web add ./lx-byte-selvedge-0.4.1.tgz`。将文件名换成实际下载的文件。安装期间请保留原包。
3. 核对插件版本和启用状态，按提示重启。在本地项目发送对应帮助命令，例如 `/lxread help`，检查语言和已有设置。原来关闭的插件请保持关闭。
4. 若需回退，请从备份或[上一版合集](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.0)取回同名插件。上一版第 01 至 60 款使用 0.3.0，第 61 至 100 款使用 0.4.0。按旧版清单核实校验值，再重复第 2、3 步。更换宿主版本前另存独立备份。

相对路径只从当前会话的工作目录开始查找。多目录项目中找不到文件时，请先确认当前本地目录。前台任务可能尚未出现在后台作业清单，转入后台后可再次检查。

[DSH workspace migration / 工作区迁移](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.0-rc.1/docs/upgrade-guide/v0.4.0-alpha.1/workspace-environment/guide.zh.md) · [Validation / 实测范围](testing.md)
