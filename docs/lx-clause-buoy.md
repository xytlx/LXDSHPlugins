# LXClauseBuoy · Constraint retention / 压缩约束保真

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-clause-buoy-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-clause-buoy/README.md) · [All plugins / 全部插件](../README.md)

## English

Trace exact user phrases through successive compaction summaries. Enter up to eight phrases separated by |. Follow each number from older to newer summaries.

Send `/lxclauses help` in a local session. Replace example inputs with your own.

```text
/lxclauses match keep units | draft only
```

![Instructions in DSH Web](screenshots/lx-clause-buoy/help-en.png)

Two phrases appear in the original request. Only the first survives word for word.

![Constraint retention in DSH Web](screenshots/lx-clause-buoy/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Each phrase is case sensitive and limited to 160 characters. Compares direct user text and up to six summaries with recorded coverage. Searches at most 2 Mi characters. Reworded constraints can still be valid. It does not restore context. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

以用户指定短语核对近期多次摘要及被覆盖的原话，标记字面变化。输入最多 8 条短语，用 | 分隔。按编号从旧到新查看命中变化。

在本地会话输入 `/lxclauses help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxclauses match keep units | draft only
```

![插件用法](screenshots/lx-clause-buoy/help-zh-CN.png)

原文中有两条短语，摘要只逐字保留了第一条。

![压缩约束保真实装效果](screenshots/lx-clause-buoy/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。每条短语上限 160 个字符，区分大小写。核对用户正文及最多 6 次有覆盖证据的摘要，文本总预算 2 Mi 字符。未逐字命中不表示约束失效，不会恢复上下文。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
