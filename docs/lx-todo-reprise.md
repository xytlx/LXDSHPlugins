# LXTodoReprise · Unfinished task changes / 待办断点比对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-todo-reprise-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-todo-reprise/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare the two latest task lists to find missing, reopened and still-active tasks. Read the old and new row numbers without copying task contents into the report.

Send `/lxtodos help` in a local session. Replace example inputs with your own.

```text
/lxtodos compare
```

![Instructions in DSH Web](screenshots/lx-todo-reprise/help-en.png)

A completed task reopens, one disappears and one is still in progress.

![Unfinished task changes in DSH Web](screenshots/lx-todo-reprise/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Matches identical task text, preferring unchanged states. An edited task can look removed and newly added. Repeated text is flagged. Checks up to 2,000 items per snapshot and 4,096 characters per item. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

比较最近两次待办快照，定位消失、重开、停滞和重复的任务序号。查看前后序号。报告中不重复列出待办正文。

在本地会话输入 `/lxtodos help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxtodos compare
```

![插件用法](screenshots/lx-todo-reprise/help-zh-CN.png)

一项已完成任务重新打开，一项消失，另一项仍在进行。

![待办断点比对实装效果](screenshots/lx-todo-reprise/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。按完全相同的待办内容匹配，优先对应状态未变项。改名可能表现为先删后加，同文条目会标明。每份快照最多 2,000 项，每项最多 4,096 个字符。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
