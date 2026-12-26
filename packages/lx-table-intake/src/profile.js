// Generated from tooling/panels.json
export default {
  "id": "lx-table-intake",
  "identity": "LXTableIntake",
  "command": "lxtable",
  "title": [
    "Table intake check",
    "表格导入体检"
  ],
  "heading": [
    "Table intake check help",
    "表格导入体检用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "Export file, e.g. data.csv",
    "表格路径，如 数据.csv"
  ],
  "intro": [
    "Find malformed CSV and TSV records, header issues and formula-like cells before importing.",
    "检查 CSV、TSV 的表头、引号、坏行、空值和高风险公式单元格。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "observations.csv",
  "files": true,
  "path": "M3 4h18v16H3zM3 9h18M8 4v16m6-11v11M3 14h18",
  "tone": "#295745",
  "detail": [
    "Use a UTF-8 CSV or TSV file. Reported line numbers include quoted line breaks.",
    "输入 UTF-8 的 CSV 或 TSV 路径。按原文件行号定位，计入引号内换行。"
  ],
  "limits": [
    "Up to 2 MiB and 100,000 records. Delimiter is inferred from the first record, with .tsv as a hint. Assumes a header, double quotes and doubled quotes for escapes. Counts possible formulas for manual review, excludes signed decimal numbers and never evaluates content. Only locations and counts are shown.",
    "最多 2 MiB、10 万条记录。按首条记录推测逗号、制表符或分号，参考 .tsv 后缀。首行为表头，双引号包裹字段，连续两个双引号表示转义。疑似公式供人工核查，排除带符号的常规十进制数，不执行内容。仅展示位置与计数。"
  ],
  "tool": "lx_table_check"
}
