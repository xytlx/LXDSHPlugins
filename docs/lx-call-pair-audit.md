# LXCallPairAudit · Tool call pairing / 工具调用配对诊断

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-call-pair-audit-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-call-pair-audit/README.md) · [All plugins / 全部插件](../README.md)

## English

Locate missing, duplicate and out-of-order call receipts without showing their contents. Match by call ID within each turn and check the step. Calls may return out of order.

Send `/lxcallpairs help` in a local session. Replace example inputs with your own.

```text
/lxcallpairs scan
```

![Instructions in DSH Web](screenshots/lx-call-pair-audit/help-en.png)

Start with completed turns. Return order can differ between calls. Compare event numbers without exposing IDs or arguments.

One ID is reused and a finished turn lacks a receipt. Event numbers locate both issues without exposing arguments.

![Tool call pairing in DSH Web](screenshots/lx-call-pair-audit/en.png)

Last 2,048 events. Edge entries may be outside the window or in progress. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

配对当前会话内的调用与回执，指出空标识、重复、缺失和先后顺序异常，区分窗口边缘。按轮次内的调用标识匹配并核对步骤。不同调用可以乱序返回。

在本地会话输入 `/lxcallpairs help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcallpairs scan
```

![插件用法](screenshots/lx-call-pair-audit/help-zh-CN.png)

优先核对结束的轮次。不同调用可乱序返回，按事件号核对，无需展示调用标识和参数。

样例中一个调用标识被复用，结束的轮次还有一条回执缺失。按事件号定位，无需查看参数。

![工具调用配对诊断实装效果](screenshots/lx-call-pair-audit/zh-CN.png)

最近 2,048 个事件。边界记录可能位于窗口外或仍在进行。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
