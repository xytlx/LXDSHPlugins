# LXSheetEpochLens · Spreadsheet date system / 表格日期基准核验

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-sheet-epoch-lens-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-sheet-epoch-lens/README.md) · [All plugins / 全部插件](../README.md)

## English

Show both Excel date systems side by side for cells with calendar formats in an XLSX workbook. Enter a workbook to see its date base and the alternative interpretation of numeric date cells.

Send `/lxdates help` in a local session. Replace example inputs with your own.

```text
/lxdates inspect lab.xlsx
```

![Instructions in DSH Web](screenshots/lx-sheet-epoch-lens/help-en.png)

The same stored number represents June 2025 in this workbook but May 2021 under the other date system.

![Spreadsheet date system in DSH Web](screenshots/lx-sheet-epoch-lens/en.png)

Up to 256 sheets and 400,000 cells. Looks for direct calendar styles and common year or day formats, excluding time-only values. Displays whole seconds. No date conversion is saved. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

识别工作簿 1900 或 1904 日期基准，对显式日期样式的数值列出两套解释。输入工作簿，对照日期基准和同一序号在另一种基准下的含义。

在本地会话输入 `/lxdates help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxdates inspect lab.xlsx
```

![插件用法](screenshots/lx-sheet-epoch-lens/help-zh-CN.png)

同一个值在本工作簿中指向 2025 年 6 月，切换基准解读则落在 2021 年 5 月。

![表格日期基准核验实装效果](screenshots/lx-sheet-epoch-lens/zh-CN.png)

最多 256 张表、40 万个单元格。识别直接日期样式与常见年、日格式，排除纯时间。显示到秒，不保存任何日期转换。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
