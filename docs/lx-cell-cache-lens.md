# LXCellCacheLens · Spreadsheet formula results / 表格公式缓存核查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-cell-cache-lens-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-cell-cache-lens/README.md) · [All plugins / 全部插件](../README.md)

## English

Locate missing, blank and error results for spreadsheet formulas without recalculating the workbook. Enter a workbook and look for formula coordinates that need a fresh calculation.

Send `/lxformulas help` in a local session. Replace example inputs with your own.

```text
/lxformulas inspect results.xlsx
```

![Instructions in DSH Web](screenshots/lx-cell-cache-lens/help-en.png)

In manual mode, four formulas have a zero, an error, a missing result and an empty string.

![Spreadsheet formula results in DSH Web](screenshots/lx-cell-cache-lens/en.png)

Up to 256 sheets and 400,000 cells. Checks explicit formulas including shared entries. A cached zero counts as a result. The workbook may still need recalculation. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

统计 XLSX 公式单元格，定位无缓存、错误值、空结果及手动计算标记。输入工作簿，查找需要另行复算的公式位置。

在本地会话输入 `/lxformulas help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxformulas inspect results.xlsx
```

![插件用法](screenshots/lx-cell-cache-lens/help-zh-CN.png)

工作簿采用手动计算，四个公式分别为零值、错误、无缓存和空字符串。

![表格公式缓存核查实装效果](screenshots/lx-cell-cache-lens/zh-CN.png)

最多 256 张表、40 万个单元格。检查显式公式和共享公式项，缓存为零视为有值。缓存存在仍可能需要复算。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
