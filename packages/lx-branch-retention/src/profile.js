// Generated from tooling/panels.json
export default {
  "id": "lx-branch-retention",
  "identity": "LXBranchRetention",
  "version": "0.4.0",
  "command": "lxbranches",
  "title": [
    "Branch retention review",
    "分支清理前核对"
  ],
  "heading": [
    "Branch retention review help",
    "分支清理前核对用法"
  ],
  "action": [
    "Review branches",
    "核对分支"
  ],
  "verb": "review",
  "hint": [
    "Branch inventory TSV",
    "分支清单 TSV"
  ],
  "intro": [
    "Review branch retention reasons before removing a worktree or branch.",
    "检查 Git 分支清单的上游、领先落后、当前分支和工作树占用，逐项给出保留依据。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#7c4930",
  "path": "M6 4a2 2 0 1 1 0 4 2 2 0 1 1 0-4m0 4v10m0-5h6a5 5 0 0 0 5-5m-2-4h4v4h-4zM4 18h4v3H4z",
  "detail": [
    "Export a tab-separated inventory as shown in Help. Check upstream and worktree status first. Paths are hidden.",
    "按帮助示例导出制表符分隔的清单。优先核对上游与工作树占用。结果隐藏工作树路径。"
  ],
  "limits": [
    "Up to 1 MiB. English track labels or the documented fields. A synced branch is only a review candidate. Nothing is deleted.",
    "最多 1 MiB，使用英文跟踪状态或文档字段。已同步的分支仅供人工复核，不执行删除。"
  ],
  "example": "branches.tsv",
  "files": true,
  "tool": "lx_branch_retention",
  "shared": [
    "limits",
    "tabular"
  ],
  "guide": [
    [
      "In a UTF-8 terminal save git branch --format=\"%(HEAD)%09%(refname:short)%09%(upstream:short)%09%(upstream:track,nobracket)%09%(worktreepath)\" > branches.tsv. Use English tracking labels. No header row."
    ],
    [
      "使用 UTF-8 终端保存 git branch --format=\"%(HEAD)%09%(refname:short)%09%(upstream:short)%09%(upstream:track,nobracket)%09%(worktreepath)\" > branches.tsv。用英文跟踪状态，不加表头。"
    ]
  ]
}
