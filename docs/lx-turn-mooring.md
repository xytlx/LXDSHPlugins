# LXTurnMooring · Interrupted turns / 中断回合定位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-turn-mooring-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-turn-mooring/README.md) · [All plugins / 全部插件](../README.md)

## English

Find interrupted turns, missing endings and replies without visible text. Read from the latest turn back. T is the turn and @ is its event number.

Send `/lxturns help` in a local session. Replace example inputs with your own.

```text
/lxturns inspect
```

![Instructions in DSH Web](screenshots/lx-turn-mooring/help-en.png)

One reply ended normally. A second turn stopped before any visible answer appeared.

![Interrupted turns in DSH Web](screenshots/lx-turn-mooring/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Checks recorded assistant text blocks, not whether the screen rendered them. An active turn can look unfinished. No replay, model request or automatic recovery. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

核对回合起止、可见回复与结束原因，标出缺末尾或没有可见文字的轮次。从最近一次往回看。T 表示回合，@ 表示事件序号。

在本地会话输入 `/lxturns help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxturns inspect
```

![插件用法](screenshots/lx-turn-mooring/help-zh-CN.png)

一个回合正常结束，另一个在给出可见回复前中断。

![中断回合定位实装效果](screenshots/lx-turn-mooring/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。只核对已记录的助手文本块。无法判断屏幕是否成功渲染。进行中的回合也可能没有结尾。不会重放、请求模型或自动恢复。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
