// Generated from tooling/panels.json
export default {
  "id": "lx-deck-disclosure",
  "identity": "LXDeckDisclosure",
  "version": "0.2.0",
  "command": "lxhidden",
  "title": [
    "Hidden slide content",
    "幻灯片隐藏内容清点"
  ],
  "heading": [
    "Hidden slide content help",
    "幻灯片隐藏内容清点用法"
  ],
  "action": [
    "Inspect slides",
    "清点隐藏内容"
  ],
  "verb": "inspect",
  "hint": [
    "PPTX file",
    "PPTX 文件"
  ],
  "intro": [
    "Count hidden slides, notes and comments in presentation order without showing their text.",
    "按幻灯片顺序列出隐藏页、非占位备注与批注计数，不显示文字内容。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "talk.pptx",
  "files": true,
  "tool": "lx_deck_disclosure",
  "tone": "#0c6081",
  "path": "M3 4h18v12H3zM12 16v5m-4 0h8M6 10q6-7 12 0-6 7-12 0M5 18 19 3",
  "detail": [
    "Enter a presentation before sharing it. Review hidden pages and note-bearing shapes in slide order.",
    "分享前输入演示文稿，按演示顺序核对隐藏页和带备注的文本形状。"
  ],
  "limits": [
    "Up to 500 slides. Counts nonblank note shapes and recognized comment records. Excludes common number, date and footer placeholders. Unlinked parts and unsupported relationships require review.",
    "最多 500 页。统计含内容的备注形状和可识别的批注记录，排除常见页码、日期与页脚占位符。未关联部件及不支持的关系需复核。"
  ],
  "shared": [
    "office-zip",
    "office-xml",
    "office-parts"
  ],
  "guide": [
    [
      "Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. This inventory is limited to slide, notes and comment relationships. Check masters, attachments and metadata separately before sharing."
    ],
    [
      "仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 只清点幻灯片、备注和批注关系。公开前请另行检查母版、附件和元数据。"
    ]
  ]
}
