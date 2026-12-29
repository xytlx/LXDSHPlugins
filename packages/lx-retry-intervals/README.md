# LXRetryIntervals

## Model retry intervals

Compare planned model retry delays with observed starts, matched by retry ID. S is the model step. Each row compares the recorded delay with elapsed time.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-retry-intervals-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxretries help`. The result panel opens above the composer. Choose **Measure retries**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxretries en` and `/lxretries zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxretries measure
```

Only the last 2,048 events in this session, excluding an inherited prefix. Pairs must agree on retry ID, turn, step and attempt. Skips missing and conflicting records. Durations come from the session clock and may include sleep or scheduling delays. Does not retry the request.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-retry-intervals` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 模型重试时间账

配对模型重试计划与实际开始事件，分开统计计划延迟、实测间隔和无起点重试。S 代表模型步骤。逐行核对重试计划与实际开始时间。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-retry-intervals-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxretries help`。输入框上方会显示面板。点击「核对重试」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxretries zh-CN` 或 `/lxretries en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxretries measure
```

限本会话最近 2,048 条事件，排除分支继承记录。按重试标识、回合、步骤和次数精确配对。缺项或冲突不计入时长。时间戳可能包含休眠与调度延迟，不会重试请求。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-retry-intervals`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
