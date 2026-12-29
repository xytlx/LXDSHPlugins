# LXDecodeRateTrend

## Generation speed trend

Compare recorded output rates and a time-weighted aggregate across session steps. Use the bars to find slow steps. Inspect the event number and measured interval before comparing another model.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-decode-rate-trend-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxrates help`. The result panel opens above the composer. Choose **Plot rates**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxrates en` and `/lxrates zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxrates showrates
```

Last 2,048 events. Only measured decode intervals with recorded usage. Retried steps are separate.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Select a row for its token count and recorded UTC interval. The overall rate divides summed tokens by summed decode time.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-decode-rate-trend` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 生成速度趋势看板

按会话步骤呈现输出速率走势与加权均值，分开缺失数据和含重试样本，点选查看时间范围。用条形图定位慢步骤，对比模型前请先核对事件号和测量区间。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-decode-rate-trend-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxrates help`。输入框上方会显示面板。点击「查看速率」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxrates zh-CN` 或 `/lxrates en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxrates showrates
```

最近 2,048 个事件，仅统计有用量和有效解码时长的步骤。重试步骤单列。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

点开一行可查看词元数量与 UTC 时间范围。整体速率按总词元数除以总解码时间。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-decode-rate-trend`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
