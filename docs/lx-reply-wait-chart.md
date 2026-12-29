# LXReplyWaitChart · First response latency / 首字等待分布看板

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-reply-wait-chart-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-reply-wait-chart/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare first-token waits against a budget and locate slow streaks and the nearest-rank P95. Enter milliseconds. A wait exactly on the budget is within it. Look for missing or retried steps before drawing conclusions.

Send `/lxlatency help` in a local session. Replace example inputs with your own.

```text
/lxlatency measure 2500
```

![Instructions in DSH Web](screenshots/lx-reply-wait-chart/help-en.png)

Select a row to see the budget difference and the current streak. Missing and retried steps interrupt the streak.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

Compare a short sequence of measured waits against the chosen threshold. Consecutive slow steps stand out.

![First response latency in DSH Web](screenshots/lx-reply-wait-chart/en.png)

Last 2,048 events. P95 uses valid non-retried measurements. Time to first token can include reasoning. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对照首字等待预算，显示超标时长、连续超标区间与 P95，区分重试和计时缺失。输入毫秒数。恰好达到预算仍算达标，分析前请复核缺失或重试步骤。

在本地会话输入 `/lxlatency help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxlatency measure 2500
```

![插件用法](screenshots/lx-reply-wait-chart/help-zh-CN.png)

点开一行查看相对预算的差值和当前连续超出次数。缺失和重试步骤会中止连续计数。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

用选定的预算核对一组计时样本，找到连续超出的步骤。

![首字等待分布看板实装效果](screenshots/lx-reply-wait-chart/zh-CN.png)

最近 2,048 个事件。P95 只用有效且无重试的测量值。首个词元可能属于思考阶段。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
