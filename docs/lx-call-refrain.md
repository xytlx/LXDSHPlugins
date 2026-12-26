# LXCallRefrain · Repeated tool sequences / 重复工具序列定位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-call-refrain-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-call-refrain/README.md) · [All plugins / 全部插件](../README.md)

## English

Find repeated tool-name sequences within a single turn and count failed or missing results. Inspect the shortest repeating pattern and follow its first event. Arguments remain private.

Send `/lxcycles help` in a local session. Replace example inputs with your own.

```text
/lxcycles find
```

![Instructions in DSH Web](screenshots/lx-call-refrain/help-en.png)

A pair of tool names repeats three times in one turn. One result is an error.

![Repeated tool sequences in DSH Web](screenshots/lx-call-refrain/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Looks for three or more consecutive repetitions of one to twelve names in a turn. Chooses the shortest pattern and skips overlapping runs. Different arguments can explain the same pattern. It never blocks a tool or infers a deadlock. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

在同一回合识别连续重复的工具名称序列，列出周期、重复轮数和失败数。查看最短重复序列及起始事件，不展示工具参数。

在本地会话输入 `/lxcycles help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcycles find
```

![插件用法](screenshots/lx-call-refrain/help-zh-CN.png)

两个工具名在同一回合交替出现三轮，其中一次返回错误。

![重复工具序列定位实装效果](screenshots/lx-call-refrain/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。在同一回合寻找由 1 到 12 个工具名组成且连续出现至少三轮的序列。优先最短周期，跳过重叠段。参数不同可能造成正常重复。不阻止调用，不认定死循环。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
