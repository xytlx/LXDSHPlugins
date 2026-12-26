// Generated from tooling/panels.json
export default {
  "id": "lx-image-aliases",
  "identity": "LXImageAliases",
  "version": "0.2.0",
  "command": "lxrefs",
  "title": [
    "Reference image migration",
    "引用式图片迁移"
  ],
  "heading": [
    "Reference image migration help",
    "引用式图片迁移用法"
  ],
  "action": [
    "Convert references",
    "转换引用"
  ],
  "verb": "convert",
  "hint": [
    "Markdown file",
    "Markdown 文件"
  ],
  "intro": [
    "Turn unambiguous local Markdown image references into copyable inline syntax and flag missing definitions.",
    "解析 Markdown 的本地引用式图片，生成可复制的行内写法，指出未定义与冲突引用。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "article.md",
  "files": true,
  "tool": "lx_image_aliases",
  "tone": "#85435c",
  "path": "M3 5h13v14H3zM4 16l4-5 4 4 3-2M18 8h3v8h-3M7 8h1",
  "detail": [
    "Enter a Markdown file. Copy suggested inline replacements without editing the original.",
    "输入 Markdown 文件，复制建议的行内写法，原文件保持不变。"
  ],
  "limits": [
    "UTF-8 up to 2 MiB, 60,000 lines and 4,000 references. Simple one-line definitions only. External and ambiguous references are skipped. File existence is not checked. A result can contain alt text, local paths and titles.",
    "UTF-8 限 2 MiB、6 万行、4,000 项引用。仅处理简单单行定义。跳过外链和歧义项，不检查图片存在性。结果可能包含替代文字、本地路径与标题。"
  ],
  "shared": [
    "md-lines"
  ],
  "guide": [
    [
      "For example, `![Map][site]` and `[site]: plot.png` become `![Map](plot.png)`. Use each suggested replacement in its original document directory."
    ],
    [
      "例如 `![Map][site]` 配合 `[site]: plot.png` 可改写为 `![Map](plot.png)`。请在原文档所在目录使用建议写法。"
    ]
  ]
}
