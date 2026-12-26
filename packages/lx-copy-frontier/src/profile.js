// Generated from tooling/panels.json
export default {
  "id": "lx-copy-frontier",
  "identity": "LXCopyFrontier",
  "version": "0.2.0",
  "command": "lxcopied",
  "title": [
    "Copied text boundary",
    "长文件复制断点定位"
  ],
  "heading": [
    "Copied text boundary help",
    "长文件复制断点定位用法"
  ],
  "action": [
    "Find boundary",
    "定位断点"
  ],
  "verb": "compare",
  "hint": [
    "Original | pasted copy",
    "原文 | 粘贴副本"
  ],
  "intro": [
    "Compare a saved paste with its source and find the first missing UTF-8 byte, line and column.",
    "比较源文本与保存的粘贴副本，识别完整、仅换行变化、前缀截断与中间改动，给出续接位置。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "source.txt | pasted.txt",
  "files": true,
  "tool": "lx_copy_frontier",
  "tone": "#475634",
  "path": "M9 4h11v13h-3M4 8h11v13H4zM4 15h3m3 0h2m3 0h4M8 11h3",
  "detail": [
    "Save the pasted text in a separate project file. Enter the source first. Clipboard access is unnecessary.",
    "先将粘贴内容保存为项目内的独立文件。原文填在前面，无需访问剪贴板。"
  ],
  "limits": [
    "Two UTF-8 files up to 12 MiB each. Compares Unicode code points and folds CR, LF and CRLF. Byte offsets include a leading byte-order mark. Does not display the text itself.",
    "两个 UTF-8 文件各限 12 MiB。按 Unicode 码点比较，统一处理 CR、LF 与 CRLF。字节偏移包含开头的字节顺序标记。不显示文件正文。"
  ],
  "guide": [
    [
      "If the result says “Prefix truncated”, resume at the indicated original byte offset. For a divergence, review the differing position before appending anything."
    ],
    [
      "若显示「前缀截断」，可从标注的原文字节偏移继续。若显示「中途不同」，请先核对差异位置，再决定是否拼接。"
    ]
  ]
}
