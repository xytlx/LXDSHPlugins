# LXQuoteBearing

## Quotation locator

Locate a quote by turn, event, text block, line and column in the active conversation. Enter a phrase. Matches that differ only in spaces or line breaks get their own label.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-quote-bearing-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxquote help`. The result panel opens above the composer. Enter the requested input and choose **Locate**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxquote en` and `/lxquote zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxquote find soil density
```

Only the last 2,048 events in this session, excluding an inherited prefix. Searches direct user and assistant text only. Case sensitive, up to 256 characters per query and 2 Mi characters total. Non-overlapping hits, 16 locations shown. Columns count Unicode code points, not visual width or grapheme clusters.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-quote-bearing` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 原话回查定位

查找当前会话的用户和助手正文，按轮次列出事件、行列及空白差异。输入要查找的原话。空格或换行不同的命中会单独标记。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-quote-bearing-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxquote help`。输入框上方会显示面板。按提示填写参数后点击「定位」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxquote zh-CN` 或 `/lxquote en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxquote find soil density
```

限本会话最近 2,048 条事件，排除分支继承记录。仅查用户与助手正文，区分大小写。短语最多 256 个字符，正文总预算 2 Mi 字符。按不重叠命中计数，展示 16 处位置。列按 Unicode 码点计算，不代表显示宽度或字形簇。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-quote-bearing`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
