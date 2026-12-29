# LXModelRoutePair

## Model route check

Compare the active session model and provider with the current DSH defaults. Check whether a model switch reached this session. Only the model and provider identifiers are compared.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-model-route-pair-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxroute help`. The result panel opens above the composer. Choose **Check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxroute en` and `/lxroute zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxroute check
```

Reads the selected provider and model identifiers from the session and DSH defaults. Conceals URLs and suspicious identifiers. Names can still be private. No API call, credential inspection, model switch, connectivity check or verification of the upstream backend.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-model-route-pair` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 当前与默认模型核对

并列比对当前与默认的提供方、模型及差异。检查切换模型后本会话是否跟随。仅比较模型与提供方标识。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-model-route-pair-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxroute help`。输入框上方会显示面板。点击「检查」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxroute zh-CN` 或 `/lxroute en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxroute check
```

从会话和 DSH 默认配置读取提供方与模型名，隐藏网址和可疑标识。自定义名称也可能涉及隐私。不发请求、不读凭证、不切换模型，不验证网络连通性或实际后端。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-model-route-pair`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
