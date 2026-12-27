// Generated from tooling/panels.json
export default {
  "id": "lx-review-line-map",
  "identity": "LXReviewLineMap",
  "version": "0.4.0",
  "command": "lxlinemap",
  "title": [
    "Review line mapping",
    "评审行号迁移"
  ],
  "heading": [
    "Review line mapping help",
    "评审行号迁移用法"
  ],
  "action": [
    "Map lines",
    "迁移行号"
  ],
  "verb": "map",
  "hint": [
    "Patch | old path | line list",
    "补丁 | 旧路径 | 行号列表"
  ],
  "intro": [
    "Map review comments from old file lines to new locations in a saved patch.",
    "按统一补丁将旧文件行号映射到新位置，标出被删除、重命名或需要重新定位的评论。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#7b3c58",
  "path": "M4 5h6M4 10h4m-4 5h6m4-6h6m-6 5h6m-6 5h6M9 7l4 4-4 4",
  "detail": [
    "Enter a path relative to the repository and comma-separated original line numbers. Re-anchor removed lines manually.",
    "输入仓库相对路径和逗号分隔的原始行号。被移除的行需人工重定位。"
  ],
  "limits": [
    "Complete unified diff up to 2 MiB and 100 queries. Lines outside hunks use offsets. File length cannot be verified.",
    "完整统一差异最多 2 MiB、100 个行号。块外按偏移推算，无法核实原文件长度。"
  ],
  "example": "review.diff | src/main.js | 2,5,9",
  "files": true,
  "tool": "lx_review_line_map",
  "shared": [
    "limits",
    "git-names",
    "diff",
    "changes"
  ],
  "guide": [
    [
      "Use git diff --no-color BASE HEAD > review.diff with your own refs. An offset outside the hunks assumes the line exists in the original."
    ],
    [
      "可用 git diff --no-color BASE HEAD > review.diff 导出，替换成自己的版本。块外偏移假设原始行号存在。"
    ]
  ]
}
