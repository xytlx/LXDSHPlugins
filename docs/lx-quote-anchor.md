# LXQuoteAnchor · Quote relocation / 改稿前原文引用复位

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-quote-anchor-0.5.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-quote-anchor/README.md) · [All plugins / 全部插件](../README.md)

## English

Move a selected quote to its new line numbers only when its text remains unique. Enter a relative path and 1-based inclusive line range. Provide old and new UTF-8 text. Review ambiguous positions before editing.

Send `/lxlinecite help` in a local session. Replace example inputs with your own.

```text
/lxlinecite demo
```

![Instructions in DSH Web](screenshots/lx-quote-anchor/help-en.png)

Move a selected quote to its new line numbers only when its text remains unique.

![Quote relocation in DSH Web](screenshots/lx-quote-anchor/en.png)

Enter a relative path and 1-based inclusive line range. Provide old and new UTF-8 text. Review ambiguous positions before editing. Only language is saved.

## 简体中文

在新稿中重新定位原文区间，遇重复段落停止自动认领，导出可复制引用。输入相对路径和起止行号，从 1 开始并包含末行。提供新旧两份文本，命中多处时请人工选择。

在本地会话输入 `/lxlinecite help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxlinecite demo
```

![插件用法](screenshots/lx-quote-anchor/help-zh-CN.png)

在新稿中重新定位原文区间，遇重复段落停止自动认领，导出可复制引用。

![改稿前原文引用复位实装效果](screenshots/lx-quote-anchor/zh-CN.png)

输入相对路径和起止行号，从 1 开始并包含末行。提供新旧两份文本，命中多处时请人工选择。仅保存语言。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
