// Generated from tooling/panels.json
export default {
  "id": "lx-cell-cache-lens",
  "identity": "LXCellCacheLens",
  "version": "0.2.0",
  "command": "lxformulas",
  "title": [
    "Spreadsheet formula results",
    "表格公式缓存核查"
  ],
  "heading": [
    "Spreadsheet formula results help",
    "表格公式缓存核查用法"
  ],
  "action": [
    "Check results",
    "检查缓存"
  ],
  "verb": "inspect",
  "hint": [
    "XLSX file",
    "XLSX 文件"
  ],
  "intro": [
    "Locate missing, blank and error results for spreadsheet formulas without recalculating the workbook.",
    "统计 XLSX 公式单元格，定位无缓存、错误值、空结果及手动计算标记。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "results.xlsx",
  "files": true,
  "tool": "lx_cell_cache_lens",
  "tone": "#65428b",
  "path": "M4 3h16v18H4zM4 9h16M4 15h8M12 9v12M15 15l2 2 3-5",
  "detail": [
    "Enter a workbook and look for formula coordinates that need a fresh calculation.",
    "输入工作簿，查找需要另行复算的公式位置。"
  ],
  "limits": [
    "Up to 256 sheets and 400,000 cells. Checks explicit formulas including shared entries. A cached zero counts as a result. The workbook may still need recalculation.",
    "最多 256 张表、40 万个单元格。检查显式公式和共享公式项，缓存为零视为有值。缓存存在仍可能需要复算。"
  ],
  "shared": [
    "office-zip",
    "office-xml",
    "office-parts",
    "sheet-cells"
  ],
  "guide": [
    [
      "Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. S1!B4 means cell B4 in the first sheet. Inspect, recalculate and save a copy in a trusted spreadsheet application before exporting."
    ],
    [
      "仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 S1!B4 表示第一张表的 B4 单元格。可在可信表格软件中核对，在副本中复算并保存后再导出。"
    ]
  ]
}
