# LXToolLatencyLog

## Tool timings

Rank completed tool calls by cumulative time and count failures in the current session. Use a tool in this session, then refresh. The totals include observed nested calls.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-tool-latency-log-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxtiming help`. The result panel opens above the composer. Choose **Refresh**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxtiming en` and `/lxtiming zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxtiming check
```

- `/lxtiming clear` — Reset counters

Measures completed tools/execute callbacks since activation or reset. Calls stopped earlier by policy may be absent. Durations can overlap or nest. The sum is not elapsed session time. Reports the busiest 20 names, with a cap on distinct entries. Clearing also excludes calls already in flight.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Session counters are held in memory and disappear on reload. No arguments, return content, call identifiers or messages are retained. Only the language setting persists.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-tool-latency-log` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 工具耗时与失败统计

按当前会话记录工具耗时、调用与失败次数，可清空。在本会话使用工具后刷新。累计时长包含观察到的嵌套调用。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-tool-latency-log-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxtiming help`。输入框上方会显示面板。点击「刷新」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxtiming zh-CN` 或 `/lxtiming en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxtiming check
```

- `/lxtiming clear` — 清空统计

统计启用或重置后完成的 tools/execute 回调。更早被权限拦下的调用可能不在内。并发和嵌套耗时会重叠，合计不能视为会话实际用时。展示累计耗时前 20 名，限制工具名总量。清空时排除尚未结束的旧调用。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。按会话在内存中计数，重启即消失。不保留参数、输出、调用标识或消息正文。仅持久保存语言。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-tool-latency-log`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
