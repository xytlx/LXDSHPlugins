// Generated from tooling/panels.json
export default {
  "id": "lx-quote-evidence-kit",
  "identity": "LXQuoteEvidenceKit",
  "version": "0.4.0",
  "command": "lxcitations",
  "title": [
    "Quotation evidence kit",
    "引文逐字核对包"
  ],
  "heading": [
    "Quotation evidence kit help",
    "引文逐字核对包用法"
  ],
  "action": [
    "Verify quotes",
    "逐条核对"
  ],
  "verb": "verify",
  "hint": [
    "Source text | citation table",
    "原文 | 引文表"
  ],
  "intro": [
    "Check quotations against declared source lines and separate whitespace changes from mismatches.",
    "提供引文核实技能，按给定行范围逐条比对原文与引句，区分逐字相同、空白差异与不匹配。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#3e458d",
  "path": "M8 5H4v6h5v4l-4 3m14-13h-4v6h5v4l-4 3M9 20h6",
  "detail": [
    "Use columns id, start, end and quote. Line numbers start at one and include both endpoints. Provide the whole cited span.",
    "列名为 id、start、end、quote。行号从 1 开始，包含两端。请提供整个引用区间的文字。"
  ],
  "limits": [
    "Source up to 2 MiB and 1,000 CSV or TSV claims up to 1 MiB. No semantic, licensing or attribution judgment.",
    "原文限 2 MiB，引文表限 1 MiB、1,000 条。不判断语义、许可或署名是否合规。"
  ],
  "example": "paper.txt | quotes.tsv",
  "files": true,
  "tool": "lx_quote_evidence_kit",
  "skill": true,
  "requires": [
    "skills"
  ],
  "shared": [
    "limits",
    "tabular",
    "practice"
  ],
  "guide": [
    [
      "For a quotation spanning lines 2 to 4, enter Q1,2,4 and the complete text in one quoted CSV field. The comparison normalizes line endings only for exact matching.",
      "In the DSH skill chooser, select lx-quote-evidence-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently."
    ],
    [
      "若引用第 2 至 4 行，填 Q1,2,4，再把全部引文放在一个带引号的 CSV 字段里。严格匹配只统一换行符。",
      "在 DSH 技能选择器中选择 lx-quote-evidence-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。"
    ]
  ]
}
