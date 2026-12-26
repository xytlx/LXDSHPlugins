# LXToolLatencyLog · Tool timings / 工具耗时与失败统计

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-tool-latency-log-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-tool-latency-log/README.md) · [All plugins / 全部插件](../README.md)

## English

Rank completed tool calls by cumulative time and count failures in the current session. Use a tool in this session, then refresh. The totals include observed nested calls.

Send `/lxtiming help` in a local session. Replace example inputs with your own.

```text
/lxtiming check
/lxtiming clear    # Reset counters
```

![Instructions in DSH Web](screenshots/lx-tool-latency-log/help-en.png)

Three file reads were measured. One failed, and the report retained no arguments.

![Tool timings in DSH Web](screenshots/lx-tool-latency-log/en.png)

Measures completed tools/execute callbacks since activation or reset. Calls stopped earlier by policy may be absent. Durations can overlap or nest. The sum is not elapsed session time. Reports the busiest 20 names, with a cap on distinct entries. Clearing also excludes calls already in flight. Session counters are held in memory and disappear on reload. No arguments, return content, call identifiers or messages are retained. Only the language setting persists.

## 简体中文

按当前会话记录工具耗时、调用与失败次数，可清空。在本会话使用工具后刷新。累计时长包含观察到的嵌套调用。

在本地会话输入 `/lxtiming help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxtiming check
/lxtiming clear    # 清空统计
```

![插件用法](screenshots/lx-tool-latency-log/help-zh-CN.png)

记录了三次文件读取，其中一次失败。统计中不保留参数。

![工具耗时与失败统计实装效果](screenshots/lx-tool-latency-log/zh-CN.png)

统计启用或重置后完成的 tools/execute 回调。更早被权限拦下的调用可能不在内。并发和嵌套耗时会重叠，合计不能视为会话实际用时。展示累计耗时前 20 名，限制工具名总量。清空时排除尚未结束的旧调用。按会话在内存中计数，重启即消失。不保留参数、输出、调用标识或消息正文。仅持久保存语言。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
