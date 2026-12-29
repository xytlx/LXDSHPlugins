// Generated from tooling/panels.json
export default {
  "id": "lx-bookmark-field-check",
  "identity": "LXBookmarkFieldCheck",
  "version": "0.4.0",
  "command": "lxbookmarks",
  "title": [
    "Word cross-references",
    "Word 交叉引用核查"
  ],
  "heading": [
    "Word cross-references help",
    "Word 交叉引用核查用法"
  ],
  "action": [
    "Check references",
    "核对引用"
  ],
  "verb": "audit",
  "hint": [
    "Word document",
    "Word 文档"
  ],
  "intro": [
    "Trace bookmark names and broken Word cross-references across split field instructions.",
    "核对 Word 内部书签、跳转和 REF 类域，定位失效目标、重复书签和无法确定的字段。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#235a40",
  "path": "M5 3h10v14l-5-3-5 3zM11 20h9V9m-3 3 3-3 2 3",
  "detail": [
    "Look up the reported target in the bookmarks dialog. Refresh fields after reviewing ambiguous names.",
    "在书签列表查找报告中的目标。核对重名后再由编辑器更新域。"
  ],
  "limits": [
    "Up to 20 MiB DOCX. Scans saved REF, PAGEREF, NOTEREF and internal hyperlink targets. No field evaluation.",
    "DOCX 限 20 MiB，检查已保存的 REF、PAGEREF、NOTEREF 和内部链接目标，不求解域。"
  ],
  "example": "paper.docx",
  "files": true,
  "tool": "lx_bookmark_field_check",
  "shared": [
    "limits",
    "office-zip",
    "office-xml",
    "office-parts"
  ],
  "guide": [
    [
      "Duplicate names are compared without case. A valid target does not mean that Word has refreshed the displayed text."
    ],
    [
      "书签名称忽略大小写比较。目标有效并不保证 Word 已经刷新显示文字。"
    ]
  ]
}
