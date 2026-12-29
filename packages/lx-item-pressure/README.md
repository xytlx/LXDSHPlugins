# LXItemPressure

## Request item budget

Count active messages and content blocks separately against a chosen item limit. Use an item count, not a token count. Review which message roles and blocks contribute most.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-item-pressure-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxitems help`. The result panel opens above the composer. Enter the requested input and choose **Count items**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxitems en` and `/lxitems zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxitems count 1000
```

Counts the current DSH message projection, up to 50,000 messages or 250,000 blocks. An adapter can merge, expand or omit items. Use this as an early estimate only, independent of token budgets.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-item-pressure` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 请求条目预算

按当前可见请求消息及内容块分别计数，对照自定条目预算标出贡献最大的类型。填写条目上限，单位不是 token。查看主要消息角色和内容块类型。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-item-pressure-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxitems help`。输入框上方会显示面板。按提示填写参数后点击「统计条目」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxitems zh-CN` 或 `/lxitems en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxitems count 1000
```

只统计 DSH 当前消息投影，最多 50,000 条消息或 250,000 个内容块。上游适配器可能合并、展开或省略条目。仅作预估，与 token 预算独立。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-item-pressure`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
