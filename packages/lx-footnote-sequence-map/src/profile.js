// Generated from tooling/panels.json
export default {
  "id": "lx-footnote-sequence-map",
  "identity": "LXFootnoteSequenceMap",
  "version": "0.4.0",
  "command": "lxfootnotes",
  "title": [
    "Footnote renumbering",
    "脚注引用重排"
  ],
  "heading": [
    "Footnote renumbering help",
    "脚注引用重排用法"
  ],
  "action": [
    "Preview order",
    "预览重排"
  ],
  "verb": "reorder",
  "hint": [
    "Markdown file",
    "Markdown 文档"
  ],
  "intro": [
    "Renumber Markdown footnotes by first use and preview the revised text.",
    "沿正文首次引用排序脚注并生成预览，检查缺项、重名和未用脚注，不改代码示例。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#315672",
  "path": "M4 6h10M4 11h7M4 16h4m8-11 2-2v6m-5 5c0-3 6-3 6 0l-6 6h6",
  "detail": [
    "Resolve duplicate definitions and missing targets first. Check the preview before replacing your own copy.",
    "先处理重名或缺失的定义。替换原稿前核对预览。"
  ],
  "limits": [
    "Up to 32 KiB, straight labels and single-line definitions. Fenced blocks and inline code are kept.",
    "限 32 KiB、常规标识和单行定义。保留围栏和行内代码。"
  ],
  "example": "notes.md",
  "files": true,
  "tool": "lx_footnote_sequence_map",
  "copyData": true,
  "shared": [
    "limits",
    "md-lines",
    "markup"
  ],
  "guide": [
    [
      "Use [^note] for a reference and [^note]: text on its own line for a definition. Review any unused definitions retained at the end."
    ],
    [
      "引用写作 [^note]，定义单独一行写作 [^note]: 文字。未引用的定义会排到最后，需人工核对。"
    ]
  ]
}
