# LXMarkdownPasteGrid · Markdown table to TSV / 表格粘贴保真转换

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-markdown-paste-grid-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-markdown-paste-grid/README.md) · [All plugins / 全部插件](../README.md)

## English

Copy one Markdown table as plain tab-separated text with formula guards. Count tables from one. Choose Copy data and paste as plain text. Check dates and long numbers in the destination.

Send `/lxpaste help` in a local session. Replace example inputs with your own.

```text
/lxpaste convert report.md | 2
```

![Instructions in DSH Web](screenshots/lx-markdown-paste-grid/help-en.png)

Count the header as the first exported row. A leading apostrophe guards potential formulas. Use plain-text import and confirm that the destination did not reinterpret values.

The second table includes an escaped pipe, a line break and possible formulas. Copy data keeps the report heading out of the paste.

![Markdown table to TSV in DSH Web](screenshots/lx-markdown-paste-grid/en.png)

Up to 1 MiB of Markdown. Basic pipe tables only. Output limited to 32 KiB. Spreadsheet behavior varies. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

从指定 Markdown 表格生成可复制 TSV，识别转义、代码区、换行和可能被电子表格执行的前缀。表格从 1 开始计数。选择「复制数据」并按纯文本粘贴，在目标软件复核日期与长数字。

在本地会话输入 `/lxpaste help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxpaste convert report.md | 2
```

![插件用法](screenshots/lx-markdown-paste-grid/help-zh-CN.png)

表头也会导出。潜在公式前加单引号，建议按纯文本导入并核对目标软件是否自动转换。

第二张表含转义竖线、换行与疑似公式。使用「复制数据」即可去除报告标题。

![表格粘贴保真转换实装效果](screenshots/lx-markdown-paste-grid/zh-CN.png)

最多 1 MiB Markdown，仅处理常规竖线表格。输出限 32 KiB，各表格软件的转换行为有差异。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
