// Generated from tooling/panels.json
export default {
  "id": "lx-math-span-audit",
  "identity": "LXMathSpanAudit",
  "version": "0.2.0",
  "command": "lxmath",
  "title": [
    "Math delimiter review",
    "Markdown 公式边界"
  ],
  "heading": [
    "Math delimiter review help",
    "Markdown 公式边界用法"
  ],
  "action": [
    "Check math",
    "检查公式"
  ],
  "verb": "check",
  "hint": [
    "Markdown file",
    "Markdown 文件"
  ],
  "intro": [
    "Locate likely currency collisions, missing math delimiters and display blocks crossing blank lines in Markdown.",
    "检查 Markdown 中可疑货币符、数学块开闭和代码围栏冲突，给出行号及修订提示。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "notes.md",
  "files": true,
  "tool": "lx_math_span_audit",
  "tone": "#34598c",
  "path": "M5 4h12l-3 4m3-4H5l7 8-7 8h12l-3-4M20 7v10",
  "detail": [
    "Enter a Markdown file. Review each flagged line and the suggested closing symbols.",
    "输入 Markdown 文件，逐行核对标记与建议的结束符。"
  ],
  "limits": [
    "UTF-8 up to 2 MiB and 60,000 lines. Skips fenced code, indented code and single-line code spans. Heuristics may flag valid math. Multiline inline spans and nested containers require manual checks.",
    "UTF-8 限 2 MiB、6 万行。跳过围栏代码、缩进代码和单行代码跨度。启发式提示可能误报。跨行行内代码与复杂嵌套请人工核对。"
  ],
  "shared": [
    "md-lines"
  ],
  "guide": [
    [
      "Checks `$…$`, `$$…$$`, `\\(…\\)` and `\\[…\\]`. A literal price can be written as `\\$10`. Long lines are limited to 32,768 UTF-16 units."
    ],
    [
      "检查 `$…$`、`$$…$$`、`\\(…\\)` 与 `\\[…\\]`。金额可写成 `\\$10`。单行限 32,768 个 UTF-16 码元。"
    ]
  ]
}
