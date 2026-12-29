// Generated from tooling/panels.json
export default {
  "id": "lx-run-input-gates",
  "identity": "LXRunInputGates",
  "version": "0.4.0",
  "command": "lxprecheck",
  "title": [
    "Run prerequisite checks",
    "运行前置条件清单"
  ],
  "heading": [
    "Run prerequisite checks help",
    "运行前置条件清单用法"
  ],
  "action": [
    "Check inputs",
    "核对输入"
  ],
  "verb": "check",
  "hint": [
    "Manifest CSV or TSV",
    "条件清单 CSV 或 TSV"
  ],
  "intro": [
    "Check local files and required text markers against a preflight manifest.",
    "按清单核对项目内输入文件是否可读、非空以及是否包含要求的标记，输出逐项放行依据。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#235a40",
  "path": "M5 5h14v16H5zM9 3h6v4H9zm-1 9 2 2 5-5m-6 9h6",
  "detail": [
    "Include path and marker columns. Leave the marker empty for a nonempty file check. Only use a trusted manifest.",
    "需要 path 和 marker 列。标记留空时仅要求文件非空。只使用可信清单。"
  ],
  "limits": [
    "Up to 24 entries. Marker checks read UTF-8 up to 512 KiB each. Unavailable or disallowed paths never pass.",
    "最多 24 项，标记检查每份最多读取 512 KiB UTF-8 文本。不可用或不允许的路径一律不通过。"
  ],
  "example": "inputs.tsv",
  "files": true,
  "tool": "lx_run_input_gates",
  "shared": [
    "limits",
    "tabular"
  ],
  "guide": [
    [
      "Use path,marker as the header. Example row — report.md,Approved. An empty marker requires at least one readable byte. Unavailable files need a manual path and permission check."
    ],
    [
      "表头使用 path,marker。样例行可写作 report.md,Approved。标记为空时至少要能读取一个字节。不可用的文件需复核路径与权限。"
    ]
  ]
}
