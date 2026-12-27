# LXTeamBlockMap · Team task dependencies / 任务依赖排查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-team-block-map-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-team-block-map/README.md) · [All plugins / 全部插件](../README.md)

## English

Check team task prerequisites for open chains, missing tasks and cycles. Read the latest visible revision for each task and use @ to locate the event.

Send `/lxblocks help` in a local session. Replace example inputs with your own.

```text
/lxblocks trace
```

![Instructions in DSH Web](screenshots/lx-team-block-map/help-en.png)

One prerequisite is satisfied, one is missing, and a pair of tasks depend on each other.

![Team task dependencies in DSH Web](screenshots/lx-team-block-map/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Version 2 team task records only. At most 1,000 tasks, 16,000 listed links and two million traversal steps. Readiness describes recorded dependencies only. Removed or unseen tasks need review. No scheduling, task changes or write-scope checks. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

从最新团队任务快照提取依赖，列出可启动项、阻塞链、缺失引用与循环。按任务核对最新可见修订，利用 @ 后的序号定位事件。

在本地会话输入 `/lxblocks help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxblocks trace
```

![插件用法](screenshots/lx-team-block-map/help-zh-CN.png)

一项任务前置已满足，一项缺前置，还有两个任务互相依赖。

![任务依赖排查实装效果](screenshots/lx-team-block-map/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。只检查第二版团队事件。上限为 1,000 个任务、16,000 条依赖和 200 万次遍历步骤。可开始只表示可见依赖满足，已删除或未见的前置任务需另查。不会调度或改动任务，不判断写入范围。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
