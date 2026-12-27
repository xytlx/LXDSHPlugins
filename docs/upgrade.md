# Update a plugin

[简体中文](#简体中文) · [Download by task](../README.md) · [Release assets](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.0)

| DSH Web on Windows | Which package to use |
| --- | --- |
| 0.3.0-rc.5 | Pick the package for your task in the [index](../README.md#plugin-index--插件与截图). Keep any installed 0.3.0 plugins. |
| 0.4.0-rc.1 | Use the same downloads as on 0.3.0-rc.5. Plugins from collection v0.2.0 exclude this Host. |
| Another build | Check support before installing. Leave compatibility checks on. |

**The collection tag and plugin versions are separate.** In [v0.4.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.0), plugins 01–60 use the original files from [v0.3.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.3.0). Their file hashes are unchanged. Plugins 61–100 have version 0.4.0. Only install the ones you want.

1. Record enabled plugins and back up your current profile with DSH closed. Keep the old downloads in their original folder. Save each new file separately and verify [its SHA-256](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/SHA256SUMS.txt).
2. Install the matching archive on the Plugins page. For a matching CLI on the same machine, you can also run `dsh plugin --profile web add ./lx-byte-selvedge-0.3.0.tgz` from the download folder. Replace the filename as needed. Leave the archive in place while installed.
3. Check the version and selection, then restart if prompted. Open a local project and send the plugin's help command. For the reader, try `/lxread help`. Check language and previous settings. If a previous selection was off, keep it off.
4. To return to the previous collection, disable and remove only the added plugins numbered 61–100. Check the old commands again after restarting. For a further rollback of 01–60 on DSH 0.3.0-rc.5, reinstall the matching file from [v0.2.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.2.0). If you need to revert DSH itself, restore a separate pre-upgrade profile. A migrated workspace or event log may be unreadable to the older Host. Keep a separate copy of recent work.

Local relative paths resolve in the active session directory. Tools do not search other project roots automatically. Open the intended local folder if a file is missing. A job still in the foreground may be absent from the background list. Check again after it enters the background.

## 简体中文

| Windows 上的 DSH Web 版本 | 安装建议 |
| --- | --- |
| 0.3.0-rc.5 | 按[中文索引](../README.zh-CN.md)选择。已安装的插件 0.3.0 可以继续使用。 |
| 0.4.0-rc.1 | 与0.3.0-rc.5共用同一套下载。合集 v0.2.0 中的旧包不支持此版宿主。 |
| 其他版本 | 先确认支持范围。请保留版本检查。 |

**合集版本和单款版本分开标注。** 合集 [v0.4.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.4.0) 中，第 01 至 60 款沿用 [v0.3.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.3.0) 原包，校验值相同。第 61 至 100 款为插件 0.4.0。只安装需要的插件即可。

1. 记下已启用的插件，关闭 DSH 后备份原配置。保留旧下载文件及其位置，另存新版安装包，并核对[下载清单](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/SHA256SUMS.txt)。
2. 从插件页输入压缩包绝对路径重新安装。已装同版 CLI 时，也可在下载目录执行 `dsh plugin --profile web add ./lx-byte-selvedge-0.3.0.tgz`。将文件名换成实际下载的文件。安装期间请保留原包。
3. 核对插件版本和启用状态，按提示重启。在本地项目发送对应帮助命令，例如 `/lxread help`，检查语言和已有设置。原来关闭的插件请保持关闭。
4. 若要恢复上个合集的功能范围，只需停用并卸载新增的第 61 至 100 款，重启后核对原有命令。在 DSH 0.3.0-rc.5 上，前 60 款还可回退至 [v0.2.0](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.2.0) 里的对应原包。若需退回旧宿主，请另存近期工作，并使用升级前备份的独立配置。新版改写过的工作区或会话日志可能无法由旧宿主读取。

相对路径只从当前会话的工作目录开始查找。多目录项目中找不到文件时，请先确认当前本地目录。前台任务可能尚未出现在后台作业清单，转入后台后可再次检查。

[DSH workspace migration / 工作区迁移](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.0-rc.1/docs/upgrade-guide/v0.4.0-alpha.1/workspace-environment/guide.zh.md) · [Validation / 实测范围](testing.md)
