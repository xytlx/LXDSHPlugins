# LXCellLineView · Multiline spreadsheet cells / Excel 多行单元格展开

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-cell-line-view-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-cell-line-view/README.md) · [All plugins / 全部插件](../README.md)

## English

Read individual lines in multiline cells, including empty lines in rich shared strings. Use the sheet number and address to narrow the output. Omit the second field to scan all sheets. Cell text appears in the result.

Send `/lxcelllines help` in a local session. Replace example inputs with your own.

```text
/lxcelllines expand data.xlsx | 1!B2
```

![Instructions in DSH Web](screenshots/lx-cell-line-view/help-en.png)

Sheet numbers follow workbook order, including hidden sheets. A blank line is preserved even between two text runs. Avoid sensitive cells.

One rich-text cell contains four lines, including a blank line. The panel shows each line in order.

![Multiline spreadsheet cells in DSH Web](screenshots/lx-cell-line-view/en.png)

Up to 20 MiB XLSX. Saved strings only, no formula calculation. Long lines and results are shortened. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按工作表展开被预览压平的单元格，保留实际换行、空行与坐标，区分共享文本与内联文本。按表格序号和地址筛选，省略第二项则检查全部表。结果会显示单元格文本。

在本地会话输入 `/lxcelllines help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcelllines expand data.xlsx | 1!B2
```

![插件用法](screenshots/lx-cell-line-view/help-zh-CN.png)

工作表按工作簿顺序编号，包含隐藏表。两段文字间连续的空行也会保留。请避开敏感单元格。

一个富文本单元格包含四行，其中有一行空白。面板逐行展开并保留次序。

![Excel 多行单元格展开实装效果](screenshots/lx-cell-line-view/zh-CN.png)

XLSX 限 20 MiB，仅看存储的字符串，不计算公式。长行与过多结果会缩短。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
