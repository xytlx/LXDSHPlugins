# LXScheduleGaps

## Scheduled delivery gaps

Match expected and recorded delivery times once each to locate missed and extra events. Use JSON with planned and received arrays. Add | and a tolerance in seconds, default 300.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-schedule-gaps-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxgaps help`. The result panel opens above the composer. Enter the requested input and choose **Match times**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxgaps en` and `/lxgaps zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxgaps match schedule.json | 300
```

Up to 1 MiB and 5,000 ISO 8601 timestamps on each side. Seconds and a zone are required. Rows are numbered from 1. Each sorted plan takes the earliest eligible unused receipt in a symmetric 0–86,400 second window. This maximizes chronological matches, not nearest-time accuracy. Duplicate rows count separately. No scheduling or replay.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Save a local log excerpt as `schedule.json`. The two timestamps below differ by 35 seconds.

```json
{"planned":["2026-06-01T09:00:00+08:00"],"received":["2026-06-01T01:00:35Z"]}
```

The agent can also use `lx_schedule_gaps` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-schedule-gaps` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 定时投递缺口核对

对照计划和实到时间清单，在容差内一对一配对，列出漏记、延迟和额外投递。使用含 planned 和 received 两组时间的 JSON，| 后可填容差秒数，默认 300。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-schedule-gaps-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxgaps help`。输入框上方会显示面板。按提示填写参数后点击「核对投递」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxgaps zh-CN` 或 `/lxgaps en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxgaps match schedule.json | 300
```

文件不超过 1 MiB，每侧最多 5,000 个带秒与时区的 ISO 时间。行号从 1 起算。按时间排序，在前后 0–86,400 秒容差内取最早可用回执，以配对数为先，不保证时间距离最小。重复行分别计数。不创建或补跑任务。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

将日志摘录另存为 `schedule.json`。上方两个时间换算后相差 35 秒。

助手也可以调用 `lx_schedule_gaps`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-schedule-gaps`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
