# LXScheduleStatusBoard · Automation inventory / 自动化任务总览

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-schedule-status-board-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-schedule-status-board/README.md) · [All plugins / 全部插件](../README.md)

## English

See active, paused and ended schedules by status and target without reading prompt text into the report. Use the status controls to narrow the list. Task numbers refer to this scan and change when the host list changes.

Send `/lxschedules help` in a local session. Replace example inputs with your own.

```text
/lxschedules summarize
```

![Instructions in DSH Web](screenshots/lx-schedule-status-board/help-en.png)

Active bars show minutes until the next scheduled UTC instant, with zero for due or overdue. Paused and ended entries have no countdown.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The temporary list contains three target types and an active schedule with no usable next time. Countdown values come from the sample.

![Automation inventory in DSH Web](screenshots/lx-schedule-status-board/en.png)

Up to 5,000 local schedule records. UTC times. A missing next run is never inferred from the text. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

显示各类计划的活动、暂停、结束和目标类型分布，按状态筛选近期任务，隐藏提示正文。通过状态筛选计划。任务序号只对本次扫描有效，宿主列表变化后会改变。

在本地会话输入 `/lxschedules help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxschedules summarize
```

![插件用法](screenshots/lx-schedule-status-board/help-zh-CN.png)

活动计划的条形表示距下次 UTC 时间的分钟数，已到期或逾期显示零。暂停和结束项不显示倒计时。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

临时样例列表含三种目标及一条缺少可用时间的活动计划。倒计时根据样例计算。

![自动化任务总览实装效果](screenshots/lx-schedule-status-board/zh-CN.png)

最多 5,000 个本地计划，时间按 UTC 显示。缺少下次运行时间时不从文字猜测。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
