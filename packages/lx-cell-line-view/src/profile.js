// Generated from tooling/panels.json
export default {
  "id": "lx-cell-line-view",
  "identity": "LXCellLineView",
  "version": "0.4.0",
  "command": "lxcelllines",
  "title": [
    "Multiline spreadsheet cells",
    "Excel 多行单元格展开"
  ],
  "heading": [
    "Multiline spreadsheet cells help",
    "Excel 多行单元格展开用法"
  ],
  "action": [
    "Expand lines",
    "展开各行"
  ],
  "verb": "expand",
  "hint": [
    "Workbook | optional cell",
    "工作簿 | 可选表号与单元格"
  ],
  "intro": [
    "Read individual lines in multiline cells, including empty lines in rich shared strings.",
    "按工作表展开被预览压平的单元格，保留实际换行、空行与坐标，区分共享文本与内联文本。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#254994",
  "path": "M3 4h18v16H3zM3 9h18M9 4v16m3-8h6m-6 4h4",
  "detail": [
    "Use the sheet number and address to narrow the output. Omit the second field to scan all sheets. Cell text appears in the result.",
    "按表格序号和地址筛选，省略第二项则检查全部表。结果会显示单元格文本。"
  ],
  "limits": [
    "Up to 20 MiB XLSX. Saved strings only, no formula calculation. Long lines and results are shortened.",
    "XLSX 限 20 MiB，仅看存储的字符串，不计算公式。长行与过多结果会缩短。"
  ],
  "example": "data.xlsx | 1!B2",
  "files": true,
  "tool": "lx_cell_line_view",
  "shared": [
    "limits",
    "office-zip",
    "office-xml",
    "office-parts",
    "sheet-cells"
  ],
  "guide": [
    [
      "Sheet numbers follow workbook order, including hidden sheets. A blank line is preserved even between two text runs. Avoid sensitive cells."
    ],
    [
      "工作表按工作簿顺序编号，包含隐藏表。两段文字间连续的空行也会保留。请避开敏感单元格。"
    ]
  ]
}
