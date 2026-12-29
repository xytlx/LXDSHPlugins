// Generated from tooling/panels.json
export default {
  "id": "lx-snapshot-weight",
  "identity": "LXSnapshotWeight",
  "version": "0.2.0",
  "command": "lxweights",
  "title": [
    "Untracked file sizes",
    "未跟踪文件体积排行"
  ],
  "heading": [
    "Untracked file sizes help",
    "未跟踪文件体积排行用法"
  ],
  "action": [
    "Rank files",
    "按体积排序"
  ],
  "verb": "rank",
  "hint": [
    "Untracked list",
    "未跟踪清单"
  ],
  "intro": [
    "Rank the sizes of listed untracked files and summarize their shares by top-level folder.",
    "按给定未跟踪文件清单在项目内逐个核对大小，按目录汇总体积与占比。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "untracked.txt",
  "files": true,
  "tool": "lx_snapshot_weight",
  "tone": "#0c6081",
  "path": "M3 6h7l2 2h9v12H3zM7 16v-2m5 2v-4m5 4v-6",
  "detail": [
    "Supply one project-relative path per line. Only metadata is read for listed files.",
    "清单每行填写一个项目内相对路径。对所列文件仅读取元数据。"
  ],
  "limits": [
    "UTF-8 list up to 256 KiB and 240 paths. Exact repeated paths count once. No directory walk or physical disk accounting. Missing, linked or inaccessible files are excluded.",
    "清单限 UTF-8、256 KiB、240 个路径。相同路径只计一次。不遍历目录，不计算磁盘实际占用。缺失、经过链接或无法访问的文件不计入。"
  ],
  "shared": [
    "git-names"
  ],
  "guide": [
    [
      "To prepare the snapshot yourself in PowerShell 7, run this from your repository root. Replace existing output names with unused paths.",
      "",
      "```powershell",
      "$u = git --no-optional-locks -c core.quotepath=false ls-files --others --exclude-standard\n$u | Set-Content -Encoding utf8 untracked.txt",
      "```"
    ],
    [
      "如需手工导出，可在仓库根目录用 PowerShell 7 运行上方命令。请先将输出名换成未占用的路径。"
    ]
  ]
}
