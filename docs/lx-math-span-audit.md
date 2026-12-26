# LXMathSpanAudit · Math delimiter review / Markdown 公式边界

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-math-span-audit-0.2.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-math-span-audit/README.md) · [All plugins / 全部插件](../README.md)

## English

Locate likely currency collisions, missing math delimiters and display blocks crossing blank lines in Markdown. Enter a Markdown file. Review each flagged line and the suggested closing symbols.

Send `/lxmath help` in a local session. Replace example inputs with your own.

```text
/lxmath check notes.md
```

![Instructions in DSH Web](screenshots/lx-math-span-audit/help-en.png)

Two prices look like math and a display formula crosses a blank line without closing.

![Math delimiter review in DSH Web](screenshots/lx-math-span-audit/en.png)

UTF-8 up to 2 MiB and 60,000 lines. Skips fenced code, indented code and single-line code spans. Heuristics may flag valid math. Multiline inline spans and nested containers require manual checks. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查 Markdown 中可疑货币符、数学块开闭和代码围栏冲突，给出行号及修订提示。输入 Markdown 文件，逐行核对标记与建议的结束符。

在本地会话输入 `/lxmath help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxmath check notes.md
```

![插件用法](screenshots/lx-math-span-audit/help-zh-CN.png)

两处金额容易被误作公式，另一个公式块跨过空行且未闭合。

![Markdown 公式边界实装效果](screenshots/lx-math-span-audit/zh-CN.png)

UTF-8 限 2 MiB、6 万行。跳过围栏代码、缩进代码和单行代码跨度。启发式提示可能误报。跨行行内代码与复杂嵌套请人工核对。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
