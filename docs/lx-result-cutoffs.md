# LXResultCutoffs · Truncated tool results / 工具输出截断追踪

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-result-cutoffs-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-result-cutoffs/README.md) · [All plugins / 全部插件](../README.md)

## English

Separate explicit truncation, pending pages and text hints in local tool results. Check the event number before requesting another page. A text hint may be an example in the output.

Send `/lxcutoffs help` in a local session. Replace example inputs with your own.

```text
/lxcutoffs scan
```

![Instructions in DSH Web](screenshots/lx-result-cutoffs/help-en.png)

Check the original event before requesting another page. The remaining count and cursor can refer to app-specific data.

Three sample tool results carry a cutoff flag, a next-page cursor or a text hint. Each has a different level of evidence.

![Truncated tool results in DSH Web](screenshots/lx-result-cutoffs/en.png)

Last 2,048 events in this session. Only recognizable fields and limited text samples can be detected. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

区分结果中的截断标志、分页剩余量和文本提示，定位本会话需要续查的调用，不展示内容。按事件号确认是否需要再读一页。正文提示可能只是一段示例。

在本地会话输入 `/lxcutoffs help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcutoffs scan
```

![插件用法](screenshots/lx-result-cutoffs/help-zh-CN.png)

再次请求前检查原事件。剩余计数和游标也可能是应用自有字段。

三条样例回执分别带有截断标志、下一页游标与文字提示，按证据类型区分。

![工具输出截断追踪实装效果](screenshots/lx-result-cutoffs/zh-CN.png)

仅本会话最近 2,048 个事件，只识别约定的字段和有限正文片段。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
