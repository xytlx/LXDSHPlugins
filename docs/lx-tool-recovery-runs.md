# LXToolRecoveryRuns · Tool recovery streaks / 工具故障恢复看板

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-tool-recovery-runs-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-tool-recovery-runs/README.md) · [All plugins / 全部插件](../README.md)

## English

Find runs of tool failures and the next recorded success for the same tool. Review the event ranges by tool. A later success may belong to a different request.

Send `/lxrecoveries help` in a local session. Replace example inputs with your own.

```text
/lxrecoveries scan
```

![Instructions in DSH Web](screenshots/lx-tool-recovery-runs/help-en.png)

Open a row to see the first failure, last failure and any later success. A new success need not concern the original input.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

Two tools later succeed while a third still has an open failure run. The trace does not prove the original work finished.

![Tool recovery streaks in DSH Web](screenshots/lx-tool-recovery-runs/en.png)

Last 2,048 session events. Groups by exact tool name and observed result order, regardless of arguments. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按工具梳理连续失败、后续首次成功和仍未见成功的区间，给出可回查的事件号。按工具复核事件范围。后续成功可能来自另一项请求。

在本地会话输入 `/lxrecoveries help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrecoveries scan
```

![插件用法](screenshots/lx-tool-recovery-runs/help-zh-CN.png)

展开一行查看首个失败、末次失败和后续成功事件。后续成功可能对应不同输入。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

两个工具后来出现成功记录，另一项连续失败后暂未成功。追踪结果无法证明原任务已完成。

![工具故障恢复看板实装效果](screenshots/lx-tool-recovery-runs/zh-CN.png)

最近 2,048 个会话事件。按确切工具名和结果顺序归组，不比较参数。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
