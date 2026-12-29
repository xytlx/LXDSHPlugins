# LXSlashPromptLens

## Accidental skill triggers

Preview stand-alone slash tokens in a draft against visible skill names. Paste one line here. A slash word in a quoted example may still act as a trigger.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-slash-prompt-lens-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxtriggers help`. The result panel opens above the composer. Enter the requested input and choose **Preview triggers**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxtriggers en` and `/lxtriggers zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxtriggers scan Example: /mapdata and /unknown
```

Preview only for the bundled 0.3.0-rc.5 / 0.4.0-rc.1 gesture syntax. Uses local skill metadata, up to 5,000 entries, and one line of at most 4,096 characters. Locations count Unicode code points. A manual preview does not intercept or send the draft. DSH may retain command data.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-slash-prompt-lens` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 技能误触预览

把待发送文本与当前可见的技能名交叉核对，标出斜杠触发词及所处位置。粘贴一行草稿。引用或示例中由空白分隔的斜杠词也可能触发。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-slash-prompt-lens-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxtriggers help`。输入框上方会显示面板。按提示填写参数后点击「核对触发词」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxtriggers zh-CN` 或 `/lxtriggers en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxtriggers scan Example: /mapdata and /unknown
```

按 0.3.0-rc.5 / 0.4.0-rc.1 的手势语法预览。仅查本地目录元数据，限 5,000 项和 4,096 字符的单行草稿。列按 Unicode 码点计。不会拦截或代发草稿，宿主可能留存命令数据。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-slash-prompt-lens`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
