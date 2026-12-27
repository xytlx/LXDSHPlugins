# LXCallPairAudit

## Tool call pairing

Locate missing, duplicate and out-of-order call receipts without showing their contents. Match by call ID within each turn and check the step. Calls may return out of order.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-call-pair-audit-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcallpairs help`. The result panel opens above the composer. Choose **Check pairs**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcallpairs en` and `/lxcallpairs zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxcallpairs scan
```

Last 2,048 events. Edge entries may be outside the window or in progress.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Start with completed turns. Return order can differ between calls. Compare event numbers without exposing IDs or arguments.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-call-pair-audit` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 工具调用配对诊断

配对当前会话内的调用与回执，指出空标识、重复、缺失和先后顺序异常，区分窗口边缘。按轮次内的调用标识匹配并核对步骤。不同调用可以乱序返回。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-call-pair-audit-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcallpairs help`。输入框上方会显示面板。点击「核对配对」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcallpairs zh-CN` 或 `/lxcallpairs en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxcallpairs scan
```

最近 2,048 个事件。边界记录可能位于窗口外或仍在进行。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

优先核对结束的轮次。不同调用可乱序返回，按事件号核对，无需展示调用标识和参数。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-call-pair-audit`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
