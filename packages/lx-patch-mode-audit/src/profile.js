// Generated from tooling/panels.json
export default {
  "id": "lx-patch-mode-audit",
  "identity": "LXPatchModeAudit",
  "version": "0.4.0",
  "command": "lxmodes",
  "title": [
    "Non-text patch changes",
    "补丁非正文变更核查"
  ],
  "heading": [
    "Non-text patch changes help",
    "补丁非正文变更核查用法"
  ],
  "action": [
    "Review metadata",
    "核对元数据"
  ],
  "verb": "scan",
  "hint": [
    "Git patch",
    "Git 补丁"
  ],
  "intro": [
    "Flag mode changes, submodules, symlinks, renames and binary updates outside the textual diff.",
    "从 Git 补丁中提取文件模式、符号链接、子模块、改名和二进制变化，避免只读正文。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#315672",
  "path": "M5 3h10l4 4v14H5zM14 3v6h5M8 12h8M8 16h3m3 0h2",
  "detail": [
    "Save a Git patch with extended headers. Check every non-text change against the intended commit.",
    "保存包含扩展头的 Git 补丁，逐一核对非正文改动是否符合提交目的。"
  ],
  "limits": [
    "Up to 2 MiB and 500 files. No binary decoding or repository access. Only visible metadata is counted.",
    "最多 2 MiB、500 个文件。不解码二进制，不访问仓库。仅统计补丁可见的元数据。"
  ],
  "example": "review.diff",
  "files": true,
  "tool": "lx_patch_mode_audit",
  "shared": [
    "limits",
    "git-names",
    "diff",
    "changes"
  ],
  "guide": [
    [
      "Export git diff --no-color BASE HEAD > review.diff. A mode entry can represent creation or deletion. Look up the indicated paths before approving."
    ],
    [
      "可用 git diff --no-color BASE HEAD > review.diff 导出。模式变化也可能来自新建或删除，批准前核对路径。"
    ]
  ]
}
