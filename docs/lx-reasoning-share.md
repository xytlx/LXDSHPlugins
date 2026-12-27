# LXReasoningShare · Reasoning token share / 思考用量占比看板

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-reasoning-share-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-reasoning-share/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare reasoning tokens with recorded output and separate zero, missing and inconsistent usage. Inspect individual steps before relying on the aggregate. No reasoning text is needed.

Send `/lxreasoning help` in a local session. Replace example inputs with your own.

```text
/lxreasoning inspect
```

![Instructions in DSH Web](screenshots/lx-reasoning-share/help-en.png)

Select a row to see reported reasoning and remaining output counts. The aggregate is weighted by recorded output tokens.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

Sample usage includes a measured zero and a missing breakdown. Only valid counts contribute to the share.

![Reasoning token share in DSH Web](screenshots/lx-reasoning-share/en.png)

Last 2,048 events. Includes only valid breakdowns. Zero output has no percentage. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

显示每步已报告的思考与其他输出用量，区分明确为零、未报告和数据矛盾，不查看思考正文。查看汇总前先检查各步的上报情况。无需读取思考正文。

在本地会话输入 `/lxreasoning help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxreasoning inspect
```

![插件用法](screenshots/lx-reasoning-share/help-zh-CN.png)

点开一行查看已报告的思考和其余输出量。汇总比例按有效输出量加权。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

样例用量包含明确为零和缺失细分值的情形。仅有效样本计入总占比。

![思考用量占比看板实装效果](screenshots/lx-reasoning-share/zh-CN.png)

最近 2,048 个事件，仅合并有效的细分用量。零输出不计算百分比。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
