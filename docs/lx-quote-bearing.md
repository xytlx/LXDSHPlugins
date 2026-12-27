# LXQuoteBearing · Quotation locator / 原话回查定位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-quote-bearing-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-quote-bearing/README.md) · [All plugins / 全部插件](../README.md)

## English

Locate a quote by turn, event, text block, line and column in the active conversation. Enter a phrase. Matches that differ only in spaces or line breaks get their own label.

Send `/lxquote help` in a local session. Replace example inputs with your own.

```text
/lxquote find soil density
```

![Instructions in DSH Web](screenshots/lx-quote-bearing/help-en.png)

The same phrase appears in a single line and across a line break.

![Quotation locator in DSH Web](screenshots/lx-quote-bearing/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Searches direct user and assistant text only. Case sensitive, up to 256 characters per query and 2 Mi characters total. Non-overlapping hits, 16 locations shown. Columns count Unicode code points, not visual width or grapheme clusters. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

查找当前会话的用户和助手正文，按轮次列出事件、行列及空白差异。输入要查找的原话。空格或换行不同的命中会单独标记。

在本地会话输入 `/lxquote help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxquote find soil density
```

![插件用法](screenshots/lx-quote-bearing/help-zh-CN.png)

同一短语一处在同一行，另一处跨行，报告分别标明。

![原话回查定位实装效果](screenshots/lx-quote-bearing/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。仅查用户与助手正文，区分大小写。短语最多 256 个字符，正文总预算 2 Mi 字符。按不重叠命中计数，展示 16 处位置。列按 Unicode 码点计算，不代表显示宽度或字形簇。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
