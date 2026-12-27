# Update a plugin

[简体中文](#简体中文) · [Download by task](../README.md) · [Release assets](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.3.0)

| DSH Web on Windows | Which package to use |
| --- | --- |
| 0.3.0-rc.5 | Use the 0.3.0 file for each plugin you want. The [previous release](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.2.0) remains available for recovery. |
| 0.4.0-rc.1 | Install the 0.3.0 file. Older plugin packages exclude this Host. |
| Another build | Check support before installing. Leave compatibility checks on. |

1. Record enabled plugins and back up your current profile with DSH closed. Keep the old downloads in their original folder. Save each new file separately and verify [its SHA-256](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/SHA256SUMS.txt).
2. Install the matching archive on the Plugins page. For a matching CLI on the same machine, you can also run `dsh plugin --profile web add ./lx-byte-selvedge-0.3.0.tgz` from the download folder. Replace the filename as needed. Leave the archive in place while installed.
3. Check the version and selection, then restart if prompted. Open a local project and send the plugin's help command. For the reader, try `/lxread help`. Check language and previous settings. If a previous selection was off, keep it off.
4. To roll back a plugin on 0.3.0-rc.5, reinstall its original package from v0.2.0. If you need to revert DSH itself, restore a separate pre-upgrade profile. A migrated workspace or event log may be unreadable to the older Host. Keep a separate copy of recent work.

Local relative paths resolve in the active session directory. Tools do not search other project roots automatically. Open the intended local folder if a file is missing. A job still in the foreground may be absent from the background list. Check again after it enters the background.

## 简体中文

| Windows 上的 DSH Web 版本 | 安装建议 |
| --- | --- |
| 0.3.0-rc.5 | 选择所需插件的 0.3.0 包。需回退时可取回[上个合集的原包](https://github.com/xytlx/LXDSHPlugins/releases/tag/v0.2.0)。 |
| 0.4.0-rc.1 | 使用 0.3.0 包。旧安装包不支持此宿主。 |
| 其他版本 | 先确认支持范围。请保留版本检查。 |

1. 记下已启用的插件，关闭 DSH 后备份原配置。保留旧下载文件及其位置，另存新版安装包，并核对[下载清单](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/SHA256SUMS.txt)。
2. 从插件页输入压缩包绝对路径重新安装。已装同版 CLI 时，也可在下载目录执行 `dsh plugin --profile web add ./lx-byte-selvedge-0.3.0.tgz`。将文件名换成实际下载的文件。安装期间请保留原包。
3. 核对插件版本和启用状态，按提示重启。在本地项目发送对应帮助命令，例如 `/lxread help`，检查语言和已有设置。原来关闭的插件请保持关闭。
4. 在 0.3.0-rc.5 上可重新安装 v0.2.0 合集里的原包。若需退回旧宿主，请另存近期工作，并使用升级前备份的独立配置。新版改写过的工作区或会话日志可能无法由旧宿主读取。

相对路径只从当前会话的工作目录开始查找。多目录项目中找不到文件时，请先确认当前本地目录。前台任务可能尚未出现在后台作业清单，转入后台后可再次检查。

[DSH workspace migration / 工作区迁移](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.4.0-rc.1/docs/upgrade-guide/v0.4.0-alpha.1/workspace-environment/guide.zh.md) · [Validation / 实测范围](testing.md)
