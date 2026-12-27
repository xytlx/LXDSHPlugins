# LXReplyWaitChart

## First response latency

Compare first-token waits against a budget and locate slow streaks and the nearest-rank P95. Enter milliseconds. A wait exactly on the budget is within it. Look for missing or retried steps before drawing conclusions.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-reply-wait-chart-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxlatency help`. The result panel opens above the composer. Enter the requested input and choose **Check waits**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxlatency en` and `/lxlatency zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxlatency measure 2500
```

Last 2,048 events. P95 uses valid non-retried measurements. Time to first token can include reasoning.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Select a row to see the budget difference and the current streak. Missing and retried steps interrupt the streak.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-reply-wait-chart` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 首字等待分布看板

对照首字等待预算，显示超标时长、连续超标区间与 P95，区分重试和计时缺失。输入毫秒数。恰好达到预算仍算达标，分析前请复核缺失或重试步骤。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-reply-wait-chart-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxlatency help`。输入框上方会显示面板。按提示填写参数后点击「核对等待」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxlatency zh-CN` 或 `/lxlatency en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxlatency measure 2500
```

最近 2,048 个事件。P95 只用有效且无重试的测量值。首个词元可能属于思考阶段。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

点开一行查看相对预算的差值和当前连续超出次数。缺失和重试步骤会中止连续计数。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-reply-wait-chart`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
