# LXStartWindowClashes · Schedule overlaps / 任务启动冲突预警

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-start-window-clashes-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-start-window-clashes/README.md) · [All plugins / 全部插件](../README.md)

## English

Estimate peak concurrency for the next start of each active schedule. Enter an assumed duration in minutes. Compare the overlapping groups by task number and UTC start.

Send `/lxoverlaps help` in a local session. Replace example inputs with your own.

```text
/lxoverlaps check 30
```

![Instructions in DSH Web](screenshots/lx-start-window-clashes/help-en.png)

Numbers refer to the current list order. A group may form a chain. Only the peak counts simultaneous starts within the occupancy window.

In a synthetic schedule list, three active starts overlap under a 30-minute occupancy assumption. No real task is created.

![Schedule overlaps in DSH Web](screenshots/lx-start-window-clashes/en.png)

1 to 1,440 minutes and up to 5,000 visible schedules. Touching endpoints do not overlap. Assumes no delayed execution. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

读取宿主活动计划的下一次启动时间，按自选占用时长计算冲突组和并发峰值，不读取提示正文用于展示。输入假设占用分钟数，按任务序号和 UTC 开始时间复核冲突组。

在本地会话输入 `/lxoverlaps help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxoverlaps check 30
```

![插件用法](screenshots/lx-start-window-clashes/help-zh-CN.png)

编号按当前列表顺序。冲突组可能形成链条，峰值才代表占用时段内同时运行的最大数量。

在合成计划列表中，假设每项占用 30 分钟，有三个活动计划重叠。未创建真实任务。

![任务启动冲突预警实装效果](screenshots/lx-start-window-clashes/zh-CN.png)

1 至 1,440 分钟，最多 5,000 个可见计划。相接端点不算重叠，未计入延迟执行。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
