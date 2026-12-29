# LXClauseBuoy

## Constraint retention

Trace exact user phrases through successive compaction summaries. Enter up to eight phrases separated by |. Follow each number from older to newer summaries.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-clause-buoy-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxclauses help`. The result panel opens above the composer. Enter the requested input and choose **Trace phrases**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxclauses en` and `/lxclauses zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxclauses match keep units | draft only
```

Only the last 2,048 events in this session, excluding an inherited prefix. Each phrase is case sensitive and limited to 160 characters. Compares direct user text and up to six summaries with recorded coverage. Searches at most 2 Mi characters. Reworded constraints can still be valid. It does not restore context.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-clause-buoy` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 压缩约束保真

以用户指定短语核对近期多次摘要及被覆盖的原话，标记字面变化。输入最多 8 条短语，用 | 分隔。按编号从旧到新查看命中变化。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-clause-buoy-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxclauses help`。输入框上方会显示面板。按提示填写参数后点击「核对短语」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxclauses zh-CN` 或 `/lxclauses en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxclauses match keep units | draft only
```

限本会话最近 2,048 条事件，排除分支继承记录。每条短语上限 160 个字符，区分大小写。核对用户正文及最多 6 次有覆盖证据的摘要，文本总预算 2 Mi 字符。未逐字命中不表示约束失效，不会恢复上下文。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-clause-buoy`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
