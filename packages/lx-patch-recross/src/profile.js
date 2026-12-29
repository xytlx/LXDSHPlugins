// Generated from tooling/panels.json
export default {
  "id": "lx-patch-recross",
  "identity": "LXPatchRecross",
  "version": "0.2.0",
  "command": "lxpatchsets",
  "title": [
    "Patch revision review",
    "两版补丁复核"
  ],
  "heading": [
    "Patch revision review help",
    "两版补丁复核用法"
  ],
  "action": [
    "Compare patches",
    "对照补丁"
  ],
  "verb": "compare",
  "hint": [
    "Earlier patch | later patch",
    "前版补丁 | 后版补丁"
  ],
  "intro": [
    "Compare two patch revisions by changed lines and separate moved edits from additions and withdrawals.",
    "按文件和增删内容比较两份统一差异，区分新增、撤回、只变位置与实质变动。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "v1.diff | v2.diff",
  "files": true,
  "tool": "lx_patch_recross",
  "tone": "#583c91",
  "path": "M3 4h7v16H3zM14 4h7v16h-7zM5 9h3m8 6h3M8 12h8m-2-2 2 2-2 2",
  "detail": [
    "Enter two unified diffs in revision order. File names and counts are shown without the patch content.",
    "按先后顺序输入两份统一差异，仅展示路径与统计，不显示补丁正文。"
  ],
  "limits": [
    "Up to 2 MiB, 500 paths, 500 hunks and 70,000 lines per UTF-8 patch. Compares ordered edits, ignoring unchanged context. Binary and metadata-only entries require manual review. No rename inference.",
    "两份 UTF-8 补丁各限 2 MiB、500 个路径、500 段和 7 万行。按顺序核对增删内容，忽略未改动上下文。二进制与只有元数据的条目需人工核对。不推测重命名。"
  ],
  "shared": [
    "diff",
    "git-names"
  ],
  "guide": [
    [
      "To prepare the snapshot yourself in PowerShell 7, run this from your repository root. Replace existing output names with unused paths.",
      "",
      "```powershell",
      "git --no-optional-locks diff --no-ext-diff --no-textconv | Set-Content -Encoding utf8 v1.diff",
      "```",
      "",
      "After revising your work, capture a second snapshot against the same base as `v2.diff`."
    ],
    [
      "如需手工导出，可在仓库根目录用 PowerShell 7 运行上方命令。请先将输出名换成未占用的路径。在调整后对相同基准再导出一次，另存为 `v2.diff`。"
    ]
  ]
}
