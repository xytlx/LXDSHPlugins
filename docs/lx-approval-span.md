# LXApprovalSpan · Approval wait time / 审批等待拆解

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-approval-span-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-approval-span/README.md) · [All plugins / 全部插件](../README.md)

## English

Measure total approval time without double-counting overlapping requests. Compare elapsed time with the sum of individual waits and find unmatched events.

Send `/lxwaits help` in a local session. Replace example inputs with your own.

```text
/lxwaits inspect
```

![Instructions in DSH Web](screenshots/lx-approval-span/help-en.png)

Two requests overlap. The elapsed wait is shorter than the sum of both waits.

![Approval wait time in DSH Web](screenshots/lx-approval-span/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Uses the Host timestamps of matched requests and decisions. Clock changes, missing events and duplicate IDs can affect results. Tool totals may overlap. Does not read approval reasons or issue decisions. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按请求标识配对审批，计算去重等待时间、未配对项和按工具分布。对比去重等待和逐项累计时间，找出缺少配对的记录。

在本地会话输入 `/lxwaits help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxwaits inspect
```

![插件用法](screenshots/lx-approval-span/help-zh-CN.png)

两次审批的等待有重叠，去重后总时长小于简单相加。

![审批等待拆解实装效果](screenshots/lx-approval-span/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。以配对请求与决定的宿主时间戳为准。时钟调整、缺记录及重复编号会影响统计。各工具的耗时可能重叠。不读取审批理由，不代替审批。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
