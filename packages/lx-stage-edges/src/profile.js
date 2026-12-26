// Generated from tooling/panels.json
export default {
  "id": "lx-stage-edges",
  "identity": "LXStageEdges",
  "version": "0.2.0",
  "command": "lxstage",
  "title": [
    "Staging boundary review",
    "提交遗漏核对"
  ],
  "heading": [
    "Staging boundary review help",
    "提交遗漏核对用法"
  ],
  "action": [
    "Review staging",
    "核对暂存"
  ],
  "verb": "review",
  "hint": [
    "Status snapshot",
    "状态清单"
  ],
  "intro": [
    "Separate partially staged paths, unresolved conflicts and untracked files in a saved Git status list.",
    "解析 git status --porcelain=v1 的文本快照，标记半暂存、冲突、未跟踪与纯暂存文件。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "status.txt",
  "files": true,
  "tool": "lx_stage_edges",
  "tone": "#225383",
  "path": "M4 4h6v6H4zM4 15h6v5H4zM14 5l2 2 4-4M14 17h6M3 12h18",
  "detail": [
    "Save the porcelain v1 output as UTF-8 text and keep both status columns.",
    "将 porcelain v1 输出另存为 UTF-8 文本，保留两列状态与行首空格。"
  ],
  "limits": [
    "Up to 1 MiB and 20,000 lines. No NUL separation or v2 records. Only the saved snapshot is checked. Shows up to 20 paths in review order.",
    "限 1 MiB、2 万行。不支持空字符分隔或 v2。只检查保存的快照，按核对优先级显示 20 个路径。"
  ],
  "shared": [
    "git-names"
  ],
  "guide": [
    [
      "To prepare the snapshot yourself in PowerShell 7, run this from your repository root. Replace existing output names with unused paths.",
      "",
      "```powershell",
      "$s = git --no-optional-locks -c core.quotepath=false status --porcelain=v1 --untracked-files=all\n$s | Set-Content -Encoding utf8 status.txt",
      "```"
    ],
    [
      "如需手工导出，可在仓库根目录用 PowerShell 7 运行上方命令。请先将输出名换成未占用的路径。"
    ]
  ]
}
