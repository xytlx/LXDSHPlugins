# LXItemPressure · Request item budget / 请求条目预算

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-item-pressure-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-item-pressure/README.md) · [All plugins / 全部插件](../README.md)

## English

Count active messages and content blocks separately against a chosen item limit. Use an item count, not a token count. Review which message roles and blocks contribute most.

Send `/lxitems help` in a local session. Replace example inputs with your own.

```text
/lxitems count 1000
```

![Instructions in DSH Web](screenshots/lx-item-pressure/help-en.png)

The message and block counts in a short conversation are compared with a 1,000-item limit.

![Request item budget in DSH Web](screenshots/lx-item-pressure/en.png)

Counts the current DSH message projection, up to 50,000 messages or 250,000 blocks. An adapter can merge, expand or omit items. Use this as an early estimate only, independent of token budgets. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按当前可见请求消息及内容块分别计数，对照自定条目预算标出贡献最大的类型。填写条目上限，单位不是 token。查看主要消息角色和内容块类型。

在本地会话输入 `/lxitems help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxitems count 1000
```

![插件用法](screenshots/lx-item-pressure/help-zh-CN.png)

用一个短会话分别核对消息数、内容块数与 1,000 项阈值的关系。

![请求条目预算实装效果](screenshots/lx-item-pressure/zh-CN.png)

只统计 DSH 当前消息投影，最多 50,000 条消息或 250,000 个内容块。上游适配器可能合并、展开或省略条目。仅作预估，与 token 预算独立。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
