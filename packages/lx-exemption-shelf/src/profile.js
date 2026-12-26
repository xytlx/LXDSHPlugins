// Generated from tooling/panels.json
export default {
  "id": "lx-exemption-shelf",
  "identity": "LXExemptionShelf",
  "version": "0.2.0",
  "command": "lxexemptions",
  "title": [
    "Version exemption inventory",
    "插件版本豁免清点"
  ],
  "heading": [
    "Version exemption inventory help",
    "插件版本豁免清点用法"
  ],
  "action": [
    "List exemptions",
    "清点豁免"
  ],
  "verb": "list",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Compare saved plugin version exemptions with the versions found in the current DSH profile.",
    "只读比对当前配置的版本豁免与已安装包，标明精确匹配、版本已变和未见安装。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "tone": "#176154",
  "path": "M12 2l8 3v7c0 4-3 7-8 10-5-3-8-6-8-10V5l8-3zM8 9h8m-8 4h4m3 0h1",
  "detail": [
    "Review package and DSH version pairs. Nothing is granted, revoked or updated.",
    "按包版本和宿主版本逐对核对。不会授予、撤销豁免或更新插件。"
  ],
  "limits": [
    "Shows up to 16 version pairs reported by the plugin manager. Hidden or unavailable records are not inferred. Matching versions say nothing about compatibility or security. Warning details and installation URLs are not shown.",
    "从插件管理服务返回的数据中最多展示 16 对版本。不可见记录不推断。命中包版本不代表兼容或安全，不展示告警正文和安装地址。"
  ],
  "requires": [
    "pluginManager"
  ]
}
