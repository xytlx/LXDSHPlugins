# LXContextAllotment · Context breakdown / 上下文占用拆解

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-context-allotment-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-context-allotment/README.md) · [All plugins / 全部插件](../README.md)

## English

Break down the Host estimate of current context pressure by message and tool category. Measure the current session and review which parts contribute most. No messages are removed.

Send `/lxcontext help` in a local session. Replace example inputs with your own.

```text
/lxcontext check
```

![Instructions in DSH Web](screenshots/lx-context-allotment/help-en.png)

Two synthetic tool results and one user message are measured in the same session.

![Context breakdown in DSH Web](screenshots/lx-context-allotment/en.png)

Reads DSH token-meter prices and event categories only. The uncategorized remainder can include tool declarations or differences from a prior usage baseline. The estimate can change with route or context edits. It is neither remaining capacity nor a cost calculation. If DSH has no measurement, the plugin reports that limitation. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按宿主暴露的估算字段拆分当前压力，标出主要来源和未归类量。测量当前会话，查看哪些部分占用较多。不会删除消息。

在本地会话输入 `/lxcontext help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcontext check
```

![插件用法](screenshots/lx-context-allotment/help-zh-CN.png)

在同一测试会话中，测量两条工具结果与一条用户消息。

![上下文占用拆解实装效果](screenshots/lx-context-allotment/zh-CN.png)

只使用 DSH tokenMeter 的计量值和事件类别。未归类量可能包括工具声明和上次用量基线的差额。切换路由或改动上下文可能改变估算。不能用于计算剩余额度或费用。宿主无法测量时明示限制。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
