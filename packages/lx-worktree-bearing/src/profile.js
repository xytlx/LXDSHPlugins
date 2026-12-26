// Generated from tooling/panels.json
export default {
  "id": "lx-worktree-bearing",
  "identity": "LXWorktreeBearing",
  "version": "0.2.0",
  "command": "lxworktrees",
  "title": [
    "Worktree ownership",
    "工作树归属核对"
  ],
  "heading": [
    "Worktree ownership help",
    "工作树归属核对用法"
  ],
  "action": [
    "Find worktree",
    "查归属"
  ],
  "verb": "locate",
  "hint": [
    "Tree list | absolute target",
    "工作树清单 | 目标绝对路径"
  ],
  "intro": [
    "Map a path to the deepest matching worktree in a saved listing and identify branch, lock and prune flags.",
    "将工作树列表快照与目标路径按目录边界核对，列出命中的分支及锁定、游离或可清理状态。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "trees.txt | D:/projects/paper/plot.js",
  "files": true,
  "tool": "lx_worktree_bearing",
  "tone": "#34598c",
  "path": "M12 3v7M5 15v-5h14v5M3 15h5v5H3zM16 15h5v5h-5zM9 3h6v4H9z",
  "detail": [
    "Save git worktree list --porcelain. A target path is used as comparison text only.",
    "另存 git worktree list --porcelain 的输出。目标路径仅用作比对文本。"
  ],
  "limits": [
    "UTF-8 list up to 1 MiB and 2,048 worktrees. Drive-letter paths ignore case. POSIX paths preserve case. No UNC, symlink or live branch resolution. Use sanitized paths.",
    "清单限 UTF-8、1 MiB、2,048 个工作树。盘符路径忽略大小写，POSIX 路径区分大小写。不解析 UNC、符号链接或实时分支。请先去除敏感路径。"
  ],
  "guide": [
    [
      "To prepare the snapshot yourself in PowerShell 7, run this from your repository root. Replace existing output names with unused paths.",
      "",
      "```powershell",
      "git --no-optional-locks worktree list --porcelain | Set-Content -Encoding utf8 trees.txt",
      "```"
    ],
    [
      "如需手工导出，可在仓库根目录用 PowerShell 7 运行上方命令。请先将输出名换成未占用的路径。"
    ]
  ]
}
