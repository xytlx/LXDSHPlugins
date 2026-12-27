# LXScheduleModelTrace

## Scheduled model trace

Compare recorded model names with the model expected after scheduled deliveries. Enter the exact model ID. Check turns with multiple routes and deliveries without a subsequent model record.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-schedule-model-trace-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxscheduledmodel help`. The result panel opens above the composer. Enter the requested input and choose **Check model**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxscheduledmodel en` and `/lxscheduledmodel zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxscheduledmodel trace deepseek-v4-pro
```

Last 2,048 session events. Uses delivery boundaries and recorded sources, with no inference from prompt text.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

DSH can mark other schedule notices with the same source. An intervening user message ends attribution. Rows with multiple notices are ambiguous.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-schedule-model-trace` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 定时任务模型核对

以本会话定时消息为起点，比对实际记录的模型与期望模型，区分不一致和没有可核对记录。输入确切模型标识。检查多模型轮次及未见模型记录的投递。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-schedule-model-trace-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxscheduledmodel help`。输入框上方会显示面板。按提示填写参数后点击「核对模型」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxscheduledmodel zh-CN` 或 `/lxscheduledmodel en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxscheduledmodel trace deepseek-v4-pro
```

最近 2,048 个会话事件。依据投递边界和记录的来源，不从提示正文推断。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

宿主可能为其他计划通知使用同一来源。普通用户消息会终止归属推断，多条通知共用回复时标记为不明。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-schedule-model-trace`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
