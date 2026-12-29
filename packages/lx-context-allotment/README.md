# LXContextAllotment

## Context breakdown

Break down the Host estimate of current context pressure by message and tool category. Measure the current session and review which parts contribute most. No messages are removed.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-context-allotment-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcontext help`. The result panel opens above the composer. Choose **Measure**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcontext en` and `/lxcontext zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxcontext check
```

Reads DSH token-meter prices and event categories only. The uncategorized remainder can include tool declarations or differences from a prior usage baseline. The estimate can change with route or context edits. It is neither remaining capacity nor a cost calculation. If DSH has no measurement, the plugin reports that limitation.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-context-allotment` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 上下文占用拆解

按宿主暴露的估算字段拆分当前压力，标出主要来源和未归类量。测量当前会话，查看哪些部分占用较多。不会删除消息。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-context-allotment-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcontext help`。输入框上方会显示面板。点击「测量」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcontext zh-CN` 或 `/lxcontext en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxcontext check
```

只使用 DSH tokenMeter 的计量值和事件类别。未归类量可能包括工具声明和上次用量基线的差额。切换路由或改动上下文可能改变估算。不能用于计算剩余额度或费用。宿主无法测量时明示限制。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-context-allotment`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
