// Generated from tooling/panels.json
export default {
  "id": "lx-revision-residue",
  "identity": "LXRevisionResidue",
  "version": "0.4.0",
  "command": "lxrevisions",
  "title": [
    "Word review leftovers",
    "Word 批注修订清点"
  ],
  "heading": [
    "Word review leftovers help",
    "Word 批注修订清点用法"
  ],
  "action": [
    "Count revisions",
    "统计修订"
  ],
  "verb": "inspect",
  "hint": [
    "Word document",
    "Word 文档"
  ],
  "intro": [
    "Count unresolved tracked edits and comment anchors without showing names or text.",
    "区分 Word 文档批注与修订，在正文和页眉页脚定位未清理的更改及缺少锚点的批注。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#17685c",
  "path": "M4 3h12v10H9l-5 4zM8 8h4m1 10h8m-4-4v8",
  "detail": [
    "Open the indicated parts in a trusted editor. Review orphan comment definitions and missing anchors separately.",
    "在可信编辑器中核对列出的部件。单独检查孤立批注和缺失的锚点。"
  ],
  "limits": [
    "Conventional DOCX up to 20 MiB. Counts markup elements in story parts. No acceptance, cleanup or redaction.",
    "常规 DOCX 限 20 MiB，按正文等部件中的标记元素计数。不接受修订，不清理或脱敏原文件。"
  ],
  "example": "review.docx",
  "files": true,
  "tool": "lx_revision_residue",
  "shared": [
    "limits",
    "office-zip",
    "office-xml",
    "office-parts"
  ],
  "guide": [
    [
      "A single edit may create several markup elements. An orphan means a comment definition has no matching comment reference in the scanned parts."
    ],
    [
      "一次编辑可能产生多个修订标记。孤立批注指已扫描部件中未发现对应引用的批注定义。"
    ]
  ]
}
