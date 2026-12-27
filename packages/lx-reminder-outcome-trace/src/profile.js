// Generated from tooling/panels.json
export default {
  "id": "lx-reminder-outcome-trace",
  "identity": "LXReminderOutcomeTrace",
  "version": "0.4.0",
  "command": "lxfollowup",
  "title": [
    "Reminder follow-through",
    "定时投递后续核对"
  ],
  "heading": [
    "Reminder follow-through help",
    "定时投递后续核对用法"
  ],
  "action": [
    "Trace outcomes",
    "追踪后续"
  ],
  "verb": "trace",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "Check what happened after reminder deliveries in this session.",
    "追踪本会话收到提醒后的回复、失败与中断，生成待人工核查的补办清单，避免重复执行。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#50577d",
  "path": "M4 15V9a6 6 0 0 1 12 0v2M3 15h7m1 1 4 4 7-9M8 19h1",
  "detail": [
    "Review event numbers for failed, cancelled and unanswered turns before deciding whether to rerun anything.",
    "在决定是否重跑之前，按事件号核对失败、取消和未回复的轮次。"
  ],
  "limits": [
    "Last 2,048 session events. A recorded final reply does not prove completion of external work.",
    "最近 2,048 个会话事件。记录有最终回复不能证明外部任务已完成。"
  ],
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "shared": [
    "deliveries"
  ],
  "guide": [
    [
      "Other schedule notices can share the same source. A reply is counted only with a visible final message and a completed turn."
    ],
    [
      "其他计划通知可能共用这一来源。只有同时观察到可见的最终回复和已完成轮次才计为已回复。"
    ]
  ]
}
