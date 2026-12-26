# LXUsageSources · Usage by source / 用量来源对账

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-usage-sources-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-usage-sources/README.md) · [All plugins / 全部插件](../README.md)

## English

Reconcile known input and output counts across replies, summaries and other recorded requests. See which records have both counts and which cannot be added safely.

Send `/lxusageparts help` in a local session. Replace example inputs with your own.

```text
/lxusageparts sum
```

![Instructions in DSH Web](screenshots/lx-usage-sources/help-en.png)

Reply and summary usage are added, with missing counts listed separately.

![Usage by source in DSH Web](screenshots/lx-usage-sources/en.png)

Only the last 2,048 own events. DSH reports fresh input, cache reads and cache writes separately. Input uses the reported total less output or the sum of available buckets. A partial sum is labeled. Missing calls, child sessions and pricing are outside the total. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按当前日志的回复、压缩和其他有记录来源分列已上报用量，标出缺失记录。查看哪些记录同时报告输入和输出，哪些不能可靠计入。

在本地会话输入 `/lxusageparts help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxusageparts sum
```

![插件用法](screenshots/lx-usage-sources/help-zh-CN.png)

分别列出回复与压缩摘要用量，缺失计数单列。

![用量来源对账实装效果](screenshots/lx-usage-sources/zh-CN.png)

仅核对本会话最近 2,048 条自身事件。DSH 分列未缓存输入、缓存读与写。优先用已报总量减输出，否则合计已知分项，缺项会标注下限。不推算未报调用、子会话或费用。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
