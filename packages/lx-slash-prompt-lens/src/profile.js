// Generated from tooling/panels.json
export default {
  "id": "lx-slash-prompt-lens",
  "identity": "LXSlashPromptLens",
  "version": "0.2.0",
  "command": "lxtriggers",
  "title": [
    "Accidental skill triggers",
    "技能误触预览"
  ],
  "heading": [
    "Accidental skill triggers help",
    "技能误触预览用法"
  ],
  "action": [
    "Preview triggers",
    "核对触发词"
  ],
  "verb": "scan",
  "hint": [
    "One line of draft text",
    "待核对的一行草稿"
  ],
  "intro": [
    "Preview stand-alone slash tokens in a draft against visible skill names.",
    "把待发送文本与当前可见的技能名交叉核对，标出斜杠触发词及所处位置。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "Example: /mapdata and /unknown",
  "tone": "#165e60",
  "path": "M12 3 2 20h20L12 3Zm-2 13 4-7m-3 9h2",
  "detail": [
    "Paste one line here. A slash word in a quoted example may still act as a trigger.",
    "粘贴一行草稿。引用或示例中由空白分隔的斜杠词也可能触发。"
  ],
  "limits": [
    "Preview only for the bundled 0.3.0-rc.5 / 0.4.0-rc.1 gesture syntax. Uses local skill metadata, up to 5,000 entries, and one line of at most 4,096 characters. Locations count Unicode code points. A manual preview does not intercept or send the draft. DSH may retain command data.",
    "按 0.3.0-rc.5 / 0.4.0-rc.1 的手势语法预览。仅查本地目录元数据，限 5,000 项和 4,096 字符的单行草稿。列按 Unicode 码点计。不会拦截或代发草稿，宿主可能留存命令数据。"
  ],
  "requires": [
    "skills",
    "workingDirectory"
  ],
  "shared": [
    "skill-catalog"
  ]
}
