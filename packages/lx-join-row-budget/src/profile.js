// Generated from tooling/panels.json
export default {
  "id": "lx-join-row-budget",
  "identity": "LXJoinRowBudget",
  "version": "0.4.0",
  "command": "lxjoin",
  "title": [
    "Join size preview",
    "双表关联行数预演"
  ],
  "heading": [
    "Join size preview help",
    "双表关联行数预演用法"
  ],
  "action": [
    "Estimate rows",
    "预估行数"
  ],
  "verb": "estimate",
  "hint": [
    "Left | right | left key | right key",
    "左表 | 右表 | 左列名 | 右列名"
  ],
  "intro": [
    "Predict inner, left, right and full join sizes before combining two tables.",
    "预估两张分隔表按指定列关联后的行数、未匹配数和多对多膨胀，标出影响最大的行。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#235a40",
  "path": "M3 5h7v14H3zm11 0h7v14h-7zM3 10h18M7 14h10",
  "detail": [
    "Enter both headers exactly. Review repeated keys by row number before starting a large join.",
    "输入两侧准确的列名。正式关联前，按记录号复核重复键。"
  ],
  "limits": [
    "CSV or TSV with headers, up to 2 MiB each. Exact text equality. Empty keys never match.",
    "带表头的 CSV 或 TSV，每份最多 2 MiB。按原文相等匹配，空键不匹配。"
  ],
  "example": "orders.csv | items.csv | id | order_id",
  "files": true,
  "tool": "lx_join_row_budget",
  "shared": [
    "limits",
    "tabular"
  ],
  "guide": [
    [
      "Look up L and R in the original tables. The header counts as record 1. Check many-to-many keys before choosing the join."
    ],
    [
      "用 L 与 R 对照左右原表。表头记为第 1 条，先核对多对多键，再确定关联方式。"
    ]
  ]
}
