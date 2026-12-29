// Generated from tooling/panels.json
export default {
  "id": "lx-heading-link-map",
  "identity": "LXHeadingLinkMap",
  "version": "0.4.0",
  "command": "lxoutline",
  "title": [
    "Heading link repair",
    "文档目录与锚点修正"
  ],
  "heading": [
    "Heading link repair help",
    "文档目录与锚点修正用法"
  ],
  "action": [
    "Build contents",
    "生成目录"
  ],
  "verb": "build",
  "hint": [
    "Markdown file",
    "Markdown 文档"
  ],
  "intro": [
    "Create a nested table of contents and locate broken same-page links.",
    "生成可复制的 Markdown 分级目录，逐条核对本文锚点，列出重名标题和失效跳转。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#3e458d",
  "path": "M4 4v16m0-13h5m-5 6h8m-8 6h5m4-12h7m-4 6h4m-7 6h7",
  "detail": [
    "Copy the generated outline. Check duplicate headings and link suggestions against the target renderer.",
    "可复制生成的分级目录。按实际渲染器复核重复标题和修正建议。"
  ],
  "limits": [
    "Up to 1 MiB. ATX headings and inline fragment links using an approximate GitHub-style slug.",
    "最多 1 MiB，仅处理井号标题和内联页内链接。锚点按近似 GitHub 的规则生成。"
  ],
  "example": "guide.md",
  "files": true,
  "tool": "lx_heading_link_map",
  "copyData": true,
  "shared": [
    "limits",
    "md-lines",
    "markup"
  ],
  "guide": [
    [
      "Check links with capitalization changes first. If the destination uses custom anchor rules, verify the preview before pasting."
    ],
    [
      "优先核对大小写变化。目标平台可能使用自定义锚点规则，粘贴前先预览。"
    ]
  ]
}
