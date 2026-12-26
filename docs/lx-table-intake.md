# LXTableIntake · Table intake check / 表格导入体检

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-table-intake-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-table-intake/README.md) · [All plugins / 全部插件](../README.md)

## English

Find malformed CSV and TSV records, header issues and formula-like cells before importing. Use a UTF-8 CSV or TSV file. Reported line numbers include quoted line breaks.

Send `/lxtable help` in a local session. Replace example inputs with your own.

```text
/lxtable check observations.csv
```

![Instructions in DSH Web](screenshots/lx-table-intake/help-en.png)

A multi-line field is handled correctly. The file has a repeated header, a possible formula and a short row.

![Table intake check in DSH Web](screenshots/lx-table-intake/en.png)

Up to 2 MiB and 100,000 records. Delimiter is inferred from the first record, with .tsv as a hint. Assumes a header, double quotes and doubled quotes for escapes. Counts possible formulas for manual review, excludes signed decimal numbers and never evaluates content. Only locations and counts are shown. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查 CSV、TSV 的表头、引号、坏行、空值和高风险公式单元格。输入 UTF-8 的 CSV 或 TSV 路径。按原文件行号定位，计入引号内换行。

在本地会话输入 `/lxtable help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxtable check observations.csv
```

![插件用法](screenshots/lx-table-intake/help-zh-CN.png)

含跨行字段的样例中，查出重复表头、疑似公式与缺列记录。

![表格导入体检实装效果](screenshots/lx-table-intake/zh-CN.png)

最多 2 MiB、10 万条记录。按首条记录推测逗号、制表符或分号，参考 .tsv 后缀。首行为表头，双引号包裹字段，连续两个双引号表示转义。疑似公式供人工核查，排除带符号的常规十进制数，不执行内容。仅展示位置与计数。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
