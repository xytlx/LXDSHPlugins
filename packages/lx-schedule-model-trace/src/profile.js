// Generated from tooling/panels.json
export default {
  "id": "lx-schedule-model-trace",
  "identity": "LXScheduleModelTrace",
  "version": "0.4.0",
  "command": "lxscheduledmodel",
  "title": [
    "Scheduled model trace",
    "定时任务模型核对"
  ],
  "heading": [
    "Scheduled model trace help",
    "定时任务模型核对用法"
  ],
  "action": [
    "Check model",
    "核对模型"
  ],
  "verb": "trace",
  "hint": [
    "Expected model ID",
    "期望模型标识"
  ],
  "intro": [
    "Compare recorded model names with the model expected after scheduled deliveries.",
    "以本会话定时消息为起点，比对实际记录的模型与期望模型，区分不一致和没有可核对记录。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#254994",
  "path": "M3 4h11v8H3zM8 12v5h4m2-2h7v5h-7zM6 8h5m7-3v5",
  "detail": [
    "Enter the exact model ID. Check turns with multiple routes and deliveries without a subsequent model record.",
    "输入确切模型标识。检查多模型轮次及未见模型记录的投递。"
  ],
  "limits": [
    "Last 2,048 session events. Uses delivery boundaries and recorded sources, with no inference from prompt text.",
    "最近 2,048 个会话事件。依据投递边界和记录的来源，不从提示正文推断。"
  ],
  "example": "deepseek-v4-pro",
  "history": true,
  "shared": [
    "deliveries"
  ],
  "guide": [
    [
      "DSH can mark other schedule notices with the same source. An intervening user message ends attribution. Rows with multiple notices are ambiguous."
    ],
    [
      "宿主可能为其他计划通知使用同一来源。普通用户消息会终止归属推断，多条通知共用回复时标记为不明。"
    ]
  ]
}
