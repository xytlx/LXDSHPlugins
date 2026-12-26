// Generated from tooling/panels.json
export default {
  "id": "lx-hunk-landings",
  "identity": "LXHunkLandings",
  "version": "0.2.0",
  "command": "lxhunks",
  "title": [
    "Patch position check",
    "补丁落点核对"
  ],
  "heading": [
    "Patch position check help",
    "补丁落点核对用法"
  ],
  "action": [
    "Match hunks",
    "核对落点"
  ],
  "verb": "match",
  "hint": [
    "Patch | original file",
    "补丁 | 目标原文"
  ],
  "intro": [
    "Check where each original patch hunk matches a local file and flag ambiguous or shifted positions.",
    "将单文件统一差异与目标文本逐段比对，区分原位、唯一偏移、多处匹配及不匹配。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "update.diff | source.txt",
  "files": true,
  "tool": "lx_hunk_landings",
  "tone": "#165e60",
  "path": "M4 4h7m-7 5h4M4 15h5m-5 5h7M12 9h5v7m-3-3 3 3 3-3M13 20h7",
  "detail": [
    "Enter a unified patch for one file and the target before applying the patch.",
    "输入单文件统一差异和应用前的目标文件。"
  ],
  "limits": [
    "UTF-8 patch up to 1 MiB and target up to 2 MiB. Exact independent matches of old lines, including final newline status. Up to 500 hunks and 150,000 lines with an 8 million comparison budget. No patch application or overlap simulation.",
    "UTF-8 补丁限 1 MiB，原文限 2 MiB。逐段独立精确匹配旧行，核对文件末尾换行。最多 500 段、15 万行，核对规模限两者乘积 800 万。不应用补丁，不模拟片段间重叠。"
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
      "git --no-optional-locks diff --no-ext-diff --no-textconv -- source.txt | Set-Content -Encoding utf8 update.diff",
      "```",
      "",
      "Keep the patch and supply a separate unmodified target, for example a file in a clean checkout."
    ],
    [
      "如需手工导出，可在仓库根目录用 PowerShell 7 运行上方命令。请先将输出名换成未占用的路径。保留补丁，另备未应用补丁的目标文件，例如干净检出中的文件。"
    ]
  ]
}
