# LXScheduleStatusBoard

## Automation inventory

See active, paused and ended schedules by status and target without reading prompt text into the report. Use the status controls to narrow the list. Task numbers refer to this scan and change when the host list changes.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-schedule-status-board-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxschedules help`. The result panel opens above the composer. Choose **Show status**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxschedules en` and `/lxschedules zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxschedules summarize
```

Up to 5,000 local schedule records. UTC times. A missing next run is never inferred from the text.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Active bars show minutes until the next scheduled UTC instant, with zero for due or overdue. Paused and ended entries have no countdown.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-schedule-status-board` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 自动化任务总览

显示各类计划的活动、暂停、结束和目标类型分布，按状态筛选近期任务，隐藏提示正文。通过状态筛选计划。任务序号只对本次扫描有效，宿主列表变化后会改变。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-schedule-status-board-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxschedules help`。输入框上方会显示面板。点击「查看状态」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxschedules zh-CN` 或 `/lxschedules en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxschedules summarize
```

最多 5,000 个本地计划，时间按 UTC 显示。缺少下次运行时间时不从文字猜测。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

活动计划的条形表示距下次 UTC 时间的分钟数，已到期或逾期显示零。暂停和结束项不显示倒计时。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-schedule-status-board`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
