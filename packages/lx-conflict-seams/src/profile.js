// Generated from tooling/panels.json
export default {
  "id": "lx-conflict-seams",
  "identity": "LXConflictSeams",
  "version": "0.2.0",
  "command": "lxconflicts",
  "title": [
    "Merge conflict map",
    "合并冲突分段"
  ],
  "heading": [
    "Merge conflict map help",
    "合并冲突分段用法"
  ],
  "action": [
    "Locate blocks",
    "定位冲突"
  ],
  "verb": "locate",
  "hint": [
    "File with conflict markers",
    "含冲突标记的文件"
  ],
  "intro": [
    "Locate both sides and the optional base of Git merge conflicts, including broken markers.",
    "定位普通与 diff3 冲突块，列出各侧行号、宽度不一致和未闭合的标记。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "merged.txt",
  "files": true,
  "tool": "lx_conflict_seams",
  "tone": "#65428b",
  "path": "M9 4 3 9l6 5M15 4l6 5-6 5M4 17h16M4 20h16",
  "detail": [
    "Enter a merged file. The report points to line ranges without displaying the content.",
    "输入合并中的文件。报告给出各侧行号，不展示冲突正文。"
  ],
  "limits": [
    "UTF-8 up to 2 MiB and 150,000 lines. Markers start in column one with a run of at least three symbols. Check lookalikes in examples, comments or ordinary text.",
    "UTF-8 文本限 2 MiB、15 万行。匹配行首连续至少三个相同标记字符。示例、注释与普通文本中相似写法需人工核对。"
  ],
  "guide": [
    [
      "Open the file containing `<<<<<<<`, `=======` and `>>>>>>>`. The optional `|||||||` line starts the original base."
    ],
    [
      "使用含 `<<<<<<<`、`=======` 和 `>>>>>>>` 的文件。可选的 `|||||||` 标记基线开始。"
    ]
  ]
}
