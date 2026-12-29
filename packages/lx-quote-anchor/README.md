# LXQuoteAnchor · Quote relocation / 改稿前原文引用复位

[Download / 下载 lx-quote-anchor-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-quote-anchor-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Move a selected quote to its new line numbers only when its text remains unique.
Enter a relative path and 1-based inclusive line range. Provide old and new UTF-8 text. Review ambiguous positions before editing.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxlinecite help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Click the first line then Shift-click the last. For large files use the number fields.

First use is English. Select English or 简体中文, or use /lxlinecite zh-CN or /lxlinecite en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

在新稿中重新定位原文区间，遇重复段落停止自动认领，导出可复制引用。输入相对路径和起止行号，从 1 开始并包含末行。提供新旧两份文本，命中多处时请人工选择。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxlinecite help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

单击首行，按住 Shift 选择末行。长文可直接输入行号。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "path": "notes.md",
  "text": "North\nStation B\nSouth",
  "to": 2,
  "current": "Summary\nDraft\nNorth\nStation B\nSouth",
  "from": 2
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
