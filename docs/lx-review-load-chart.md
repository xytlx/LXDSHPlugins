# LXReviewLoadChart · Review change volume / 代码评审工作量看板

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-review-load-chart-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-review-load-chart/README.md) · [All plugins / 全部插件](../README.md)

## English

Break down added and deleted lines by file and folder to focus the review. Check the busiest directory and filter files by path. Review metadata-only and binary changes separately.

Send `/lxchurn help` in a local session. Replace example inputs with your own.

```text
/lxchurn measure review.diff
```

![Instructions in DSH Web](screenshots/lx-review-load-chart/help-en.png)

The share is relative to all added and removed lines. Directory and file rows are alternate views of the same edits, so do not add them together.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The same patch is grouped by path and file. Metadata-only entries and a binary contribute no text lines.

![Review change volume in DSH Web](screenshots/lx-review-load-chart/en.png)

Up to 2 MiB and 500 files. Text churn measures lines, not complexity, risk or time. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按目录和文件显示补丁增删规模与集中度，区分改名和二进制项，可筛选本次评审重点。先看改动集中目录，再按路径筛选文件。单独复核仅元数据或二进制变更。

在本地会话输入 `/lxchurn help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxchurn measure review.diff
```

![插件用法](screenshots/lx-review-load-chart/help-zh-CN.png)

占比相对于全部增删行数。目录与文件是同一变更的两个视角，请勿相加。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

一份补丁按路径和文件分组。仅元数据和二进制文件不计入文本行数。

![代码评审工作量看板实装效果](screenshots/lx-review-load-chart/zh-CN.png)

最多 2 MiB、500 个文件。增删行数不能代表复杂度、风险或耗时。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
