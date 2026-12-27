# LXReminderOutcomeTrace · Reminder follow-through / 定时投递后续核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-reminder-outcome-trace-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-reminder-outcome-trace/README.md) · [All plugins / 全部插件](../README.md)

## English

Check what happened after reminder deliveries in this session. Review event numbers for failed, cancelled and unanswered turns before deciding whether to rerun anything.

Send `/lxfollowup help` in a local session. Replace example inputs with your own.

```text
/lxfollowup trace
```

![Instructions in DSH Web](screenshots/lx-reminder-outcome-trace/help-en.png)

Other schedule notices can share the same source. A reply is counted only with a visible final message and a completed turn.

Sample schedule messages are followed by completed, interrupted and unanswered turns. An unanswered notice stays open for review.

![Reminder follow-through in DSH Web](screenshots/lx-reminder-outcome-trace/en.png)

Last 2,048 session events. A recorded final reply does not prove completion of external work. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

追踪本会话收到提醒后的回复、失败与中断，生成待人工核查的补办清单，避免重复执行。在决定是否重跑之前，按事件号核对失败、取消和未回复的轮次。

在本地会话输入 `/lxfollowup help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxfollowup trace
```

![插件用法](screenshots/lx-reminder-outcome-trace/help-zh-CN.png)

其他计划通知可能共用这一来源。只有同时观察到可见的最终回复和已完成轮次才计为已回复。

合成计划消息后既有已回复，也有中断和未回复轮次。未回复项留给人工复核。

![定时投递后续核对实装效果](screenshots/lx-reminder-outcome-trace/zh-CN.png)

最近 2,048 个会话事件。记录有最终回复不能证明外部任务已完成。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
