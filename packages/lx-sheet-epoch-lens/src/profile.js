// Generated from tooling/panels.json
export default {
  "id": "lx-sheet-epoch-lens",
  "identity": "LXSheetEpochLens",
  "version": "0.2.0",
  "command": "lxdates",
  "title": [
    "Spreadsheet date system",
    "表格日期基准核验"
  ],
  "heading": [
    "Spreadsheet date system help",
    "表格日期基准核验用法"
  ],
  "action": [
    "Check dates",
    "核对日期"
  ],
  "verb": "inspect",
  "hint": [
    "XLSX file",
    "XLSX 文件"
  ],
  "intro": [
    "Show both Excel date systems side by side for cells with calendar formats in an XLSX workbook.",
    "识别工作簿 1900 或 1904 日期基准，对显式日期样式的数值列出两套解释。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "lab.xlsx",
  "files": true,
  "tool": "lx_sheet_epoch_lens",
  "tone": "#225383",
  "path": "M4 5h16v15H4zM8 3v5m8-5v5M4 10h16M8 15h8m-2-2 2 2-2 2",
  "detail": [
    "Enter a workbook to see its date base and the alternative interpretation of numeric date cells.",
    "输入工作簿，对照日期基准和同一序号在另一种基准下的含义。"
  ],
  "limits": [
    "Up to 256 sheets and 400,000 cells. Looks for direct calendar styles and common year or day formats, excluding time-only values. Displays whole seconds. No date conversion is saved.",
    "最多 256 张表、40 万个单元格。识别直接日期样式与常见年、日格式，排除纯时间。显示到秒，不保存任何日期转换。"
  ],
  "shared": [
    "office-zip",
    "office-xml",
    "office-parts",
    "sheet-cells"
  ],
  "guide": [
    [
      "Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. S1 is the first sheet in workbook order. Quoted dates, conditional formats and formulas without numeric caches need a separate check."
    ],
    [
      "仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 S1 表示工作簿顺序中的第一张表。文本日期、条件格式及没有数值缓存的公式需另行核对。"
    ]
  ]
}
