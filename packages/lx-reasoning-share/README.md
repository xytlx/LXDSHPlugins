# LXReasoningShare

## Reasoning token share

Compare reasoning tokens with recorded output and separate zero, missing and inconsistent usage. Inspect individual steps before relying on the aggregate. No reasoning text is needed.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-reasoning-share-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxreasoning help`. The result panel opens above the composer. Choose **Plot shares**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxreasoning en` and `/lxreasoning zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxreasoning inspect
```

Last 2,048 events. Includes only valid breakdowns. Zero output has no percentage.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Select a row to see reported reasoning and remaining output counts. The aggregate is weighted by recorded output tokens.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-reasoning-share` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 思考用量占比看板

显示每步已报告的思考与其他输出用量，区分明确为零、未报告和数据矛盾，不查看思考正文。查看汇总前先检查各步的上报情况。无需读取思考正文。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-reasoning-share-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxreasoning help`。输入框上方会显示面板。点击「查看占比」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxreasoning zh-CN` 或 `/lxreasoning en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxreasoning inspect
```

最近 2,048 个事件，仅合并有效的细分用量。零输出不计算百分比。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

点开一行查看已报告的思考和其余输出量。汇总比例按有效输出量加权。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-reasoning-share`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
