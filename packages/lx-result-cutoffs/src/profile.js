// Generated from tooling/panels.json
export default {
  "id": "lx-result-cutoffs",
  "identity": "LXResultCutoffs",
  "version": "0.4.0",
  "command": "lxcutoffs",
  "title": [
    "Truncated tool results",
    "工具输出截断追踪"
  ],
  "heading": [
    "Truncated tool results help",
    "工具输出截断追踪用法"
  ],
  "action": [
    "Find cutoffs",
    "查找截断"
  ],
  "verb": "scan",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "Separate explicit truncation, pending pages and text hints in local tool results.",
    "区分结果中的截断标志、分页剩余量和文本提示，定位本会话需要续查的调用，不展示内容。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#17685c",
  "path": "M4 5h16M4 10h16M4 15h7m3 0h.1m3 0h.1M12 19h8m-3-3 3 3-3 3",
  "detail": [
    "Check the event number before requesting another page. A text hint may be an example in the output.",
    "按事件号确认是否需要再读一页。正文提示可能只是一段示例。"
  ],
  "limits": [
    "Last 2,048 events in this session. Only recognizable fields and limited text samples can be detected.",
    "仅本会话最近 2,048 个事件，只识别约定的字段和有限正文片段。"
  ],
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "guide": [
    [
      "Check the original event before requesting another page. The remaining count and cursor can refer to app-specific data."
    ],
    [
      "再次请求前检查原事件。剩余计数和游标也可能是应用自有字段。"
    ]
  ]
}
