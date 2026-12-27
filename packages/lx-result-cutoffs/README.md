# LXResultCutoffs

## Truncated tool results

Separate explicit truncation, pending pages and text hints in local tool results. Check the event number before requesting another page. A text hint may be an example in the output.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-result-cutoffs-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcutoffs help`. The result panel opens above the composer. Choose **Find cutoffs**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcutoffs en` and `/lxcutoffs zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxcutoffs scan
```

Last 2,048 events in this session. Only recognizable fields and limited text samples can be detected.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Check the original event before requesting another page. The remaining count and cursor can refer to app-specific data.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-result-cutoffs` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 工具输出截断追踪

区分结果中的截断标志、分页剩余量和文本提示，定位本会话需要续查的调用，不展示内容。按事件号确认是否需要再读一页。正文提示可能只是一段示例。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-result-cutoffs-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcutoffs help`。输入框上方会显示面板。点击「查找截断」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcutoffs zh-CN` 或 `/lxcutoffs en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxcutoffs scan
```

仅本会话最近 2,048 个事件，只识别约定的字段和有限正文片段。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

再次请求前检查原事件。剩余计数和游标也可能是应用自有字段。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-result-cutoffs`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
