# LXScheduleGaps · Scheduled delivery gaps / 定时投递缺口核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-schedule-gaps-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-schedule-gaps/README.md) · [All plugins / 全部插件](../README.md)

## English

Match expected and recorded delivery times once each to locate missed and extra events. Use JSON with planned and received arrays. Add | and a tolerance in seconds, default 300.

Send `/lxgaps help` in a local session. Replace example inputs with your own.

```text
/lxgaps match schedule.json | 300
```

![Instructions in DSH Web](screenshots/lx-schedule-gaps/help-en.png)

Two deliveries match their plans across time zones. One is missing and one arrived outside the window.

![Scheduled delivery gaps in DSH Web](screenshots/lx-schedule-gaps/en.png)

Up to 1 MiB and 5,000 ISO 8601 timestamps on each side. Seconds and a zone are required. Rows are numbered from 1. Each sorted plan takes the earliest eligible unused receipt in a symmetric 0–86,400 second window. This maximizes chronological matches, not nearest-time accuracy. Duplicate rows count separately. No scheduling or replay. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对照计划和实到时间清单，在容差内一对一配对，列出漏记、延迟和额外投递。使用含 planned 和 received 两组时间的 JSON，| 后可填容差秒数，默认 300。

在本地会话输入 `/lxgaps help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxgaps match schedule.json | 300
```

![插件用法](screenshots/lx-schedule-gaps/help-zh-CN.png)

两条投递跨时区匹配，另有一个计划缺回执、一条投递在时间窗外。

![定时投递缺口核对实装效果](screenshots/lx-schedule-gaps/zh-CN.png)

文件不超过 1 MiB，每侧最多 5,000 个带秒与时区的 ISO 时间。行号从 1 起算。按时间排序，在前后 0–86,400 秒容差内取最早可用回执，以配对数为先，不保证时间距离最小。重复行分别计数。不创建或补跑任务。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
