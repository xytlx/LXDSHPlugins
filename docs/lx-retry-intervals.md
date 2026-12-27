# LXRetryIntervals · Model retry intervals / 模型重试时间账

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-retry-intervals-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-retry-intervals/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare planned model retry delays with observed starts, matched by retry ID. S is the model step. Each row compares the recorded delay with elapsed time.

Send `/lxretries help` in a local session. Replace example inputs with your own.

```text
/lxretries measure
```

![Instructions in DSH Web](screenshots/lx-retry-intervals/help-en.png)

The first retry started after a short delay. The second plan has no start record.

![Model retry intervals in DSH Web](screenshots/lx-retry-intervals/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Pairs must agree on retry ID, turn, step and attempt. Skips missing and conflicting records. Durations come from the session clock and may include sleep or scheduling delays. Does not retry the request. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

配对模型重试计划与实际开始事件，分开统计计划延迟、实测间隔和无起点重试。S 代表模型步骤。逐行核对重试计划与实际开始时间。

在本地会话输入 `/lxretries help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxretries measure
```

![插件用法](screenshots/lx-retry-intervals/help-zh-CN.png)

第一条重试延迟后开始，第二条计划未见开始记录。

![模型重试时间账实装效果](screenshots/lx-retry-intervals/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。按重试标识、回合、步骤和次数精确配对。缺项或冲突不计入时长。时间戳可能包含休眠与调度延迟，不会重试请求。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
