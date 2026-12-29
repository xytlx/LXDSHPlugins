# LXToolPresenceCheck

## Session tool lookup

Check the tool entries exposed to the current agent without invoking a tool. Enter a tool name exactly. Check whether the session exposes it directly or offers run_code.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-tool-presence-check-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxwhich help`. The result panel opens above the composer. Enter the requested input and choose **Look up**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxwhich en` and `/lxwhich zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxwhich check read
```

Inspects names in the current agent’s root tool catalog only. For a program-only session, verify specific bindings in the active SDK. A visible entry can still be blocked by policy or missing configuration. No test execution or global catalog scan.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-tool-presence-check` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 当前会话工具诊断

在当前 Agent 的工具目录中确认原生入口、程序化入口与不可见状态。输入准确工具名，查看本会话是否直接提供该工具或提供 run_code 入口。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-tool-presence-check-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxwhich help`。输入框上方会显示面板。按提示填写参数后点击「查询」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxwhich zh-CN` 或 `/lxwhich en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxwhich check read
```

仅检查当前 Agent 的根工具目录。程序化会话的具体绑定须核对生效中的 SDK。入口可见仍可能受权限或配置影响。不会试执行或扫描全局目录。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-tool-presence-check`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
