# LXReminderOutcomeTrace

## Reminder follow-through

Check what happened after reminder deliveries in this session. Review event numbers for failed, cancelled and unanswered turns before deciding whether to rerun anything.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-reminder-outcome-trace-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxfollowup help`. The result panel opens above the composer. Choose **Trace outcomes**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxfollowup en` and `/lxfollowup zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxfollowup trace
```

Last 2,048 session events. A recorded final reply does not prove completion of external work.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Other schedule notices can share the same source. A reply is counted only with a visible final message and a completed turn.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-reminder-outcome-trace` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 定时投递后续核对

追踪本会话收到提醒后的回复、失败与中断，生成待人工核查的补办清单，避免重复执行。在决定是否重跑之前，按事件号核对失败、取消和未回复的轮次。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-reminder-outcome-trace-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxfollowup help`。输入框上方会显示面板。点击「追踪后续」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxfollowup zh-CN` 或 `/lxfollowup en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxfollowup trace
```

最近 2,048 个会话事件。记录有最终回复不能证明外部任务已完成。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

其他计划通知可能共用这一来源。只有同时观察到可见的最终回复和已完成轮次才计为已回复。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-reminder-outcome-trace`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
