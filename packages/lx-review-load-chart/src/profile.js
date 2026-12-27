// Generated from tooling/panels.json
export default {
  "id": "lx-review-load-chart",
  "identity": "LXReviewLoadChart",
  "version": "0.4.0",
  "command": "lxchurn",
  "title": [
    "Review change volume",
    "代码评审工作量看板"
  ],
  "heading": [
    "Review change volume help",
    "代码评审工作量看板用法"
  ],
  "action": [
    "Plot changes",
    "查看改动"
  ],
  "verb": "measure",
  "hint": [
    "Git patch",
    "Git 补丁"
  ],
  "intro": [
    "Break down added and deleted lines by file and folder to focus the review.",
    "按目录和文件显示补丁增删规模与集中度，区分改名和二进制项，可筛选本次评审重点。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#315672",
  "path": "M3 5h9m-5-4v8m7-4h7M4 13h16v3H4zM4 19h11v2H4z",
  "detail": [
    "Check the busiest directory and filter files by path. Review metadata-only and binary changes separately.",
    "先看改动集中目录，再按路径筛选文件。单独复核仅元数据或二进制变更。"
  ],
  "limits": [
    "Up to 2 MiB and 500 files. Text churn measures lines, not complexity, risk or time.",
    "最多 2 MiB、500 个文件。增删行数不能代表复杂度、风险或耗时。"
  ],
  "example": "review.diff",
  "files": true,
  "tool": "lx_review_load_chart",
  "dashboard": true,
  "shared": [
    "limits",
    "git-names",
    "diff",
    "changes",
    "charts"
  ],
  "guide": [
    [
      "The share is relative to all added and removed lines. Directory and file rows are alternate views of the same edits, so do not add them together.",
      "Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text."
    ],
    [
      "占比相对于全部增删行数。目录与文件是同一变更的两个视角，请勿相加。",
      "点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。"
    ]
  ]
}
