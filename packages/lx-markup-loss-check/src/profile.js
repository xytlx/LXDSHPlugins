// Generated from tooling/panels.json
export default {
  "id": "lx-markup-loss-check",
  "identity": "LXMarkupLossCheck",
  "version": "0.4.0",
  "command": "lxmarkup",
  "title": [
    "Inline markup hazards",
    "行内标记误渲染定位"
  ],
  "heading": [
    "Inline markup hazards help",
    "行内标记误渲染定位用法"
  ],
  "action": [
    "Locate markup",
    "定位标记"
  ],
  "verb": "scan",
  "hint": [
    "Markdown file",
    "Markdown 文档"
  ],
  "intro": [
    "Locate possible raw tags, hard breaks and emphasis that may render unexpectedly.",
    "在 Markdown 正文中定位容易被当作标签、强调或删除线的字符，给出逐行转义建议。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#174f75",
  "path": "M8 5 3 12l5 7m8-14 5 7-5 7M14 4l-4 16",
  "detail": [
    "Inspect the line and column in the source. Escape literal syntax or use inline code for literal tags.",
    "按行列核对源文。对字面语法加转义，标签示例可放进行内代码。"
  ],
  "limits": [
    "Up to 1 MiB. Heuristics on one line at a time. The active renderer may handle the syntax differently.",
    "最多 1 MiB。按单行启发式定位，实际渲染器的语法处理可能不同。"
  ],
  "example": "draft.md",
  "files": true,
  "tool": "lx_markup_loss_check",
  "shared": [
    "limits",
    "md-lines",
    "markup"
  ],
  "guide": [
    [
      "Column numbers start at one in UTF-16 code units. Double-check whether the apparent markup is intentional before escaping it."
    ],
    [
      "列号按 UTF-16 代码单元从 1 开始。先确认标记是否本来就需要渲染，再决定是否转义。"
    ]
  ]
}
