# LXBatchSlotPlan · Parallel batch planner / 并行批次排程

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-batch-slot-plan-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-batch-slot-plan/README.md) · [All plugins / 全部插件](../README.md)

## English

Plan parallel work while keeping jobs with a shared resource apart. Use id, minutes and resource columns. Leave resource empty for independent jobs. Earlier rows take priority on ties.

Send `/lxslots help` in a local session. Replace example inputs with your own.

```text
/lxslots plan jobs.tsv | 3
```

![Instructions in DSH Web](screenshots/lx-batch-slot-plan/help-en.png)

Use id,minutes,resource. Each positive duration is in minutes. For example render,20,gpu and verify,5,gpu cannot overlap.

The input and archive jobs share one resource. Independent tasks can occupy the other lanes while they wait.

![Parallel batch planner in DSH Web](screenshots/lx-batch-slot-plan/en.png)

CSV or TSV up to 512 KiB and 500 jobs, 1–32 lanes. Greedy estimate with no dependency graph or execution. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

根据清单中的时长和互斥资源安排并发批次，列出各通道顺序、峰值与估计完成时间。使用 id、minutes、resource 三列。互不依赖的任务将资源留空。同等条件按原行优先。

在本地会话输入 `/lxslots help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxslots plan jobs.tsv | 3
```

![插件用法](screenshots/lx-batch-slot-plan/help-zh-CN.png)

表头使用 id,minutes,resource，时长用正整数分钟。例如 render,20,gpu 和 verify,5,gpu 不可重叠。

输入和归档任务共用一项资源。等待期间，其他通道仍可执行独立任务。

![并行批次排程实装效果](screenshots/lx-batch-slot-plan/zh-CN.png)

CSV 或 TSV 上限 512 KiB、500 项，1 至 32 个通道。按贪心策略估算，不处理依赖图，不执行。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
