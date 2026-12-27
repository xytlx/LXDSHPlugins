# LXUsageSources

## Usage by source

Reconcile known input and output counts across replies, summaries and other recorded requests. See which records have both counts and which cannot be added safely.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-usage-sources-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxusageparts help`. The result panel opens above the composer. Choose **Reconcile**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxusageparts en` and `/lxusageparts zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxusageparts sum
```

Only the last 2,048 own events. DSH reports fresh input, cache reads and cache writes separately. Input uses the reported total less output or the sum of available buckets. A partial sum is labeled. Missing calls, child sessions and pricing are outside the total.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-usage-sources` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 用量来源对账

按当前日志的回复、压缩和其他有记录来源分列已上报用量，标出缺失记录。查看哪些记录同时报告输入和输出，哪些不能可靠计入。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-usage-sources-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxusageparts help`。输入框上方会显示面板。点击「核对用量」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxusageparts zh-CN` 或 `/lxusageparts en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxusageparts sum
```

仅核对本会话最近 2,048 条自身事件。DSH 分列未缓存输入、缓存读与写。优先用已报总量减输出，否则合计已知分项，缺项会标注下限。不推算未报调用、子会话或费用。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-usage-sources`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
