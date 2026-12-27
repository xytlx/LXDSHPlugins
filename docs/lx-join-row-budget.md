# LXJoinRowBudget · Join size preview / 双表关联行数预演

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-join-row-budget-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-join-row-budget/README.md) · [All plugins / 全部插件](../README.md)

## English

Predict inner, left, right and full join sizes before combining two tables. Enter both headers exactly. Review repeated keys by row number before starting a large join.

Send `/lxjoin help` in a local session. Replace example inputs with your own.

```text
/lxjoin estimate orders.csv | items.csv | id | order_id
```

![Instructions in DSH Web](screenshots/lx-join-row-budget/help-en.png)

Look up L and R in the original tables. The header counts as record 1. Check many-to-many keys before choosing the join.

Two order rows match three item rows for the same key. The preview counts the six resulting combinations before a join.

![Join size preview in DSH Web](screenshots/lx-join-row-budget/en.png)

CSV or TSV with headers, up to 2 MiB each. Exact text equality. Empty keys never match. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

预估两张分隔表按指定列关联后的行数、未匹配数和多对多膨胀，标出影响最大的行。输入两侧准确的列名。正式关联前，按记录号复核重复键。

在本地会话输入 `/lxjoin help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxjoin estimate orders.csv | items.csv | id | order_id
```

![插件用法](screenshots/lx-join-row-budget/help-zh-CN.png)

用 L 与 R 对照左右原表。表头记为第 1 条，先核对多对多键，再确定关联方式。

同一键的两条订单记录对应三条明细，关联前可看到这组会产生六条组合。

![双表关联行数预演实装效果](screenshots/lx-join-row-budget/zh-CN.png)

带表头的 CSV 或 TSV，每份最多 2 MiB。按原文相等匹配，空键不匹配。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
