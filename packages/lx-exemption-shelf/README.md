# LXExemptionShelf

## Version exemption inventory

Compare saved plugin version exemptions with the versions found in the current DSH profile. Review package and DSH version pairs. Nothing is granted, revoked or updated.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-exemption-shelf-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxexemptions help`. The result panel opens above the composer. Choose **List exemptions**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxexemptions en` and `/lxexemptions zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxexemptions list
```

Shows up to 16 version pairs reported by the plugin manager. Hidden or unavailable records are not inferred. Matching versions say nothing about compatibility or security. Warning details and installation URLs are not shown.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-exemption-shelf` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 插件版本豁免清点

只读比对当前配置的版本豁免与已安装包，标明精确匹配、版本已变和未见安装。按包版本和宿主版本逐对核对。不会授予、撤销豁免或更新插件。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-exemption-shelf-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxexemptions help`。输入框上方会显示面板。点击「清点豁免」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxexemptions zh-CN` 或 `/lxexemptions en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxexemptions list
```

从插件管理服务返回的数据中最多展示 16 对版本。不可见记录不推断。命中包版本不代表兼容或安全，不展示告警正文和安装地址。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-exemption-shelf`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
