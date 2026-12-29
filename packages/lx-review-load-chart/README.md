# LXReviewLoadChart

## Review change volume

Break down added and deleted lines by file and folder to focus the review. Check the busiest directory and filter files by path. Review metadata-only and binary changes separately.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-review-load-chart-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxchurn help`. The result panel opens above the composer. Enter the requested input and choose **Plot changes**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxchurn en` and `/lxchurn zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxchurn measure review.diff
```

Up to 2 MiB and 500 files. Text churn measures lines, not complexity, risk or time.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The share is relative to all added and removed lines. Directory and file rows are alternate views of the same edits, so do not add them together.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The agent can also use `lx_review_load_chart` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-review-load-chart` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 代码评审工作量看板

按目录和文件显示补丁增删规模与集中度，区分改名和二进制项，可筛选本次评审重点。先看改动集中目录，再按路径筛选文件。单独复核仅元数据或二进制变更。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-review-load-chart-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxchurn help`。输入框上方会显示面板。按提示填写参数后点击「查看改动」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxchurn zh-CN` 或 `/lxchurn en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxchurn measure review.diff
```

最多 2 MiB、500 个文件。增删行数不能代表复杂度、风险或耗时。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

占比相对于全部增删行数。目录与文件是同一变更的两个视角，请勿相加。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

助手也可以调用 `lx_review_load_chart`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-review-load-chart`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
