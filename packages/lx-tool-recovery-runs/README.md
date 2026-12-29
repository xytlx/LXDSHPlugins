# LXToolRecoveryRuns

## Tool recovery streaks

Find runs of tool failures and the next recorded success for the same tool. Review the event ranges by tool. A later success may belong to a different request.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-tool-recovery-runs-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxrecoveries help`. The result panel opens above the composer. Choose **Trace recovery**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxrecoveries en` and `/lxrecoveries zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxrecoveries scan
```

Last 2,048 session events. Groups by exact tool name and observed result order, regardless of arguments.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Open a row to see the first failure, last failure and any later success. A new success need not concern the original input.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-tool-recovery-runs` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 工具故障恢复看板

按工具梳理连续失败、后续首次成功和仍未见成功的区间，给出可回查的事件号。按工具复核事件范围。后续成功可能来自另一项请求。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-tool-recovery-runs-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxrecoveries help`。输入框上方会显示面板。点击「追踪恢复」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxrecoveries zh-CN` 或 `/lxrecoveries en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxrecoveries scan
```

最近 2,048 个会话事件。按确切工具名和结果顺序归组，不比较参数。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

展开一行查看首个失败、末次失败和后续成功事件。后续成功可能对应不同输入。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-tool-recovery-runs`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
