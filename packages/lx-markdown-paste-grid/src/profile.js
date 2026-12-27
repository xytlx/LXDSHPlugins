// Generated from tooling/panels.json
export default {
  "id": "lx-markdown-paste-grid",
  "identity": "LXMarkdownPasteGrid",
  "version": "0.4.0",
  "command": "lxpaste",
  "title": [
    "Markdown table to TSV",
    "表格粘贴保真转换"
  ],
  "heading": [
    "Markdown table to TSV help",
    "表格粘贴保真转换用法"
  ],
  "action": [
    "Prepare TSV",
    "生成 TSV"
  ],
  "verb": "convert",
  "hint": [
    "Markdown | table number",
    "Markdown | 表格序号"
  ],
  "intro": [
    "Copy one Markdown table as plain tab-separated text with formula guards.",
    "从指定 Markdown 表格生成可复制 TSV，识别转义、代码区、换行和可能被电子表格执行的前缀。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#7b3c58",
  "path": "M4 6h16v14H4zM4 11h16M10 6v14m4-17h3v5h-3z",
  "detail": [
    "Count tables from one. Choose Copy data and paste as plain text. Check dates and long numbers in the destination.",
    "表格从 1 开始计数。选择「复制数据」并按纯文本粘贴，在目标软件复核日期与长数字。"
  ],
  "limits": [
    "Up to 1 MiB of Markdown. Basic pipe tables only. Output limited to 32 KiB. Spreadsheet behavior varies.",
    "最多 1 MiB Markdown，仅处理常规竖线表格。输出限 32 KiB，各表格软件的转换行为有差异。"
  ],
  "example": "report.md | 2",
  "files": true,
  "tool": "lx_markdown_paste_grid",
  "copyData": true,
  "shared": [
    "limits",
    "md-lines",
    "markup"
  ],
  "guide": [
    [
      "Count the header as the first exported row. A leading apostrophe guards potential formulas. Use plain-text import and confirm that the destination did not reinterpret values."
    ],
    [
      "表头也会导出。潜在公式前加单引号，建议按纯文本导入并核对目标软件是否自动转换。"
    ]
  ]
}
