# LXTeamRelayLedger · Team delivery receipts / 团队消息送达核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-team-relay-ledger-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-team-relay-ledger/README.md) · [All plugins / 全部插件](../README.md)

## English

Check team delivery receipts against queued messages and their intended targets. See unpaired and repeated receipts by event number without opening the message body.

Send `/lxrelay help` in a local session. Replace example inputs with your own.

```text
/lxrelay audit
```

![Instructions in DSH Web](screenshots/lx-team-relay-ledger/help-en.png)

One message has a matching receipt. A second has none in the observed window.

![Team delivery receipts in DSH Web](screenshots/lx-team-relay-ledger/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Uses version 2 team records in this session only. Receipt evidence does not prove that a person read a message. An absent receipt is inconclusive. It never resends a message. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按团队消息和目标匹配送达记录，区分已记送达、尚无回执和孤立回执。按事件序号查看未配对和重复回执，不展开消息正文。

在本地会话输入 `/lxrelay help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrelay audit
```

![插件用法](screenshots/lx-team-relay-ledger/help-zh-CN.png)

一条消息有匹配回执，另一条在当前范围内未见回执。

![团队消息送达核对实装效果](screenshots/lx-team-relay-ledger/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。只使用当前会话可见的第二版团队事件。已记送达不代表已读，缺回执也不能断定投递失败。不会重新发送消息。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
