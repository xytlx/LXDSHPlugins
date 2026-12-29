# LXDeliverableStamp

## File change receipt

Compare selected deliverables against a file receipt saved only for this session. Check a list separated by |, then save it. Check the same list again to compare.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-deliverable-stamp-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxreceipt help`. The result panel opens above the composer. Enter the requested input and choose **Check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxreceipt en` and `/lxreceipt zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxreceipt check report.md | plot.png
```

- `/lxreceipt save` — Save checked files
- `/lxreceipt clear` — Clear receipt

Up to 12 files, 8 MiB each and 48 MiB combined. Save replaces the baseline with the last complete manual check. Compare only the files explicitly listed. A file omitted from the list is unchecked. Missing files, denied access and size limits all require review. Agent calls can check explicitly named files but cannot inspect or change a manual receipt. Hashes detect differences without establishing authenticity.

Copy report copies the current result only when selected.

The agent can also use `lx_receipt_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. Full SHA-256 hashes and paths stay in memory for the current session. Clear the receipt when done. A displayed or logged report may remain in DSH.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-deliverable-stamp` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 交付文件变化核验

为明确指定的一批文件建立会话内内容摘要，复查缺件和变动。用 | 分隔文件。先检查并保存本次清单，交付时再检查同一组文件。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-deliverable-stamp-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxreceipt help`。输入框上方会显示面板。按提示填写参数后点击「检查」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxreceipt zh-CN` 或 `/lxreceipt en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxreceipt check report.md | plot.png
```

- `/lxreceipt save` — 保存本次清单
- `/lxreceipt clear` — 清除清单

最多 12 份，每份 8 MiB，总量 48 MiB。保存会用最近一次完整的手动检查覆盖基线。只复查明确列出的路径，未列出的旧文件标为未检查。文件缺失、权限不足、超限均需复核。助手调用只核验指定文件，不能查看或改动手动清单。摘要只判断是否变化，不证明文件来源。

仅在点击「复制报告」时写入当前结果。

助手也可以调用 `lx_receipt_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅持久保存语言偏好。完整 SHA-256 与文件路径仅在本会话内存中保留，用毕可清除。DSH 中已展示或记录的报告可能保留。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-deliverable-stamp`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
