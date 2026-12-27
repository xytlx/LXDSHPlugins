// Generated from tooling/panels.json
export default {
  "id": "lx-branch-edit-overlap",
  "identity": "LXBranchEditOverlap",
  "version": "0.4.0",
  "command": "lxintersect",
  "title": [
    "Branch edit overlap",
    "分支改动交集"
  ],
  "heading": [
    "Branch edit overlap help",
    "分支改动交集用法"
  ],
  "action": [
    "Find overlap",
    "查找交集"
  ],
  "verb": "compare",
  "hint": [
    "Patch A | patch B",
    "补丁 A | 补丁 B"
  ],
  "intro": [
    "Compare changed original lines and insertion points between two branches.",
    "在同一基准的两份 Git 补丁中找出重叠原行和同位插入，区分仅同文件与真正交叠。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#174f75",
  "path": "M5 4v7l7 5v5M19 4v7l-7 5M3 3h4v3H3zm14 0h4v3h-4z",
  "detail": [
    "Export complete patches from the same base. Use common line ranges and boundary insertions to choose review order.",
    "从同一基线导出完整补丁。根据相交的原行与边界插入决定评审顺序。"
  ],
  "limits": [
    "Up to 2 MiB per unified diff. Reports textual overlap only. No merge or conflict guarantee.",
    "每份统一差异限 2 MiB。仅报告文本交集，不合并，也无法保证是否冲突。"
  ],
  "example": "left.diff | right.diff",
  "files": true,
  "tool": "lx_branch_edit_overlap",
  "shared": [
    "limits",
    "git-names",
    "diff",
    "changes"
  ],
  "guide": [
    [
      "Compare git diff BASE LEFT and git diff BASE RIGHT saved in separate UTF-8 files. An insertion at an edge needs review even without common deleted lines."
    ],
    [
      "将 git diff BASE LEFT 和 git diff BASE RIGHT 分别保存为 UTF-8 文件。边界插入即使没有共同删除行也值得复核。"
    ]
  ]
}
