# LXScheduleModelTrace · Scheduled model trace / 定时任务模型核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-schedule-model-trace-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-schedule-model-trace/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare recorded model names with the model expected after scheduled deliveries. Enter the exact model ID. Check turns with multiple routes and deliveries without a subsequent model record.

Send `/lxscheduledmodel help` in a local session. Replace example inputs with your own.

```text
/lxscheduledmodel trace deepseek-v4-pro
```

![Instructions in DSH Web](screenshots/lx-schedule-model-trace/help-en.png)

DSH can mark other schedule notices with the same source. An intervening user message ends attribution. Rows with multiple notices are ambiguous.

A synthetic session contains a matching model, another route, a mixed turn and a notice without model evidence.

![Scheduled model trace in DSH Web](screenshots/lx-schedule-model-trace/en.png)

Last 2,048 session events. Uses delivery boundaries and recorded sources, with no inference from prompt text. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

以本会话定时消息为起点，比对实际记录的模型与期望模型，区分不一致和没有可核对记录。输入确切模型标识。检查多模型轮次及未见模型记录的投递。

在本地会话输入 `/lxscheduledmodel help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxscheduledmodel trace deepseek-v4-pro
```

![插件用法](screenshots/lx-schedule-model-trace/help-zh-CN.png)

宿主可能为其他计划通知使用同一来源。普通用户消息会终止归属推断，多条通知共用回复时标记为不明。

合成会话分别出现模型相符、其他路线、同轮多模型和缺失模型记录的通知。

![定时任务模型核对实装效果](screenshots/lx-schedule-model-trace/zh-CN.png)

最近 2,048 个会话事件。依据投递边界和记录的来源，不从提示正文推断。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
