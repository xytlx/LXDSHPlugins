# LXQuoteEvidenceKit · Quotation evidence kit / 引文逐字核对包

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-quote-evidence-kit-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-quote-evidence-kit/README.md) · [All plugins / 全部插件](../README.md)

## English

Check quotations against declared source lines and separate whitespace changes from mismatches. Use columns id, start, end and quote. Line numbers start at one and include both endpoints. Provide the whole cited span.

Send `/lxcitations help` in a local session. Replace example inputs with your own.

```text
/lxcitations verify paper.txt | quotes.tsv
```

![Instructions in DSH Web](screenshots/lx-quote-evidence-kit/help-en.png)

For a quotation spanning lines 2 to 4, enter Q1,2,4 and the complete text in one quoted CSV field. The comparison normalizes line endings only for exact matching.
In the DSH skill chooser, select lx-quote-evidence-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

Four quotes illustrate exact text, a spacing change, a mismatch and an invalid line range. Only IDs and positions are reported.

![Quotation evidence kit in DSH Web](screenshots/lx-quote-evidence-kit/en.png)

Source up to 2 MiB and 1,000 CSV or TSV claims up to 1 MiB. No semantic, licensing or attribution judgment. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

提供引文核实技能，按给定行范围逐条比对原文与引句，区分逐字相同、空白差异与不匹配。列名为 id、start、end、quote。行号从 1 开始，包含两端。请提供整个引用区间的文字。

在本地会话输入 `/lxcitations help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcitations verify paper.txt | quotes.tsv
```

![插件用法](screenshots/lx-quote-evidence-kit/help-zh-CN.png)

若引用第 2 至 4 行，填 Q1,2,4，再把全部引文放在一个带引号的 CSV 字段里。严格匹配只统一换行符。
在 DSH 技能选择器中选择 lx-quote-evidence-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

四条引文分别对应完全一致、空白差别、错引和行号越界。报告只列编号、位置与结果。

![引文逐字核对包实装效果](screenshots/lx-quote-evidence-kit/zh-CN.png)

原文限 2 MiB，引文表限 1 MiB、1,000 条。不判断语义、许可或署名是否合规。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
