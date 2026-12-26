// Generated from tooling/panels.json
export default {
  "id": "lx-context-allotment",
  "identity": "LXContextAllotment",
  "command": "lxcontext",
  "title": [
    "Context breakdown",
    "上下文占用拆解"
  ],
  "heading": [
    "Context breakdown help",
    "上下文占用拆解用法"
  ],
  "action": [
    "Measure",
    "测量"
  ],
  "verb": "check",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Break down the Host estimate of current context pressure by message and tool category.",
    "按宿主暴露的估算字段拆分当前压力，标出主要来源和未归类量。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "path": "M11 3a9 9 0 1 0 10 10H11zM14 3v7h7a8 8 0 0 0-7-7Z",
  "tone": "#23605c",
  "detail": [
    "Measure the current session and review which parts contribute most. No messages are removed.",
    "测量当前会话，查看哪些部分占用较多。不会删除消息。"
  ],
  "limits": [
    "Reads DSH token-meter prices and event categories only. The uncategorized remainder can include tool declarations or differences from a prior usage baseline. The estimate can change with route or context edits. It is neither remaining capacity nor a cost calculation. If DSH has no measurement, the plugin reports that limitation.",
    "只使用 DSH tokenMeter 的计量值和事件类别。未归类量可能包括工具声明和上次用量基线的差额。切换路由或改动上下文可能改变估算。不能用于计算剩余额度或费用。宿主无法测量时明示限制。"
  ],
  "allowEmpty": true
}
