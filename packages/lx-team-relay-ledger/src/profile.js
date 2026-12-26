// Generated from tooling/panels.json
export default {
  "id": "lx-team-relay-ledger",
  "identity": "LXTeamRelayLedger",
  "version": "0.2.0",
  "command": "lxrelay",
  "title": [
    "Team delivery receipts",
    "团队消息送达核对"
  ],
  "heading": [
    "Team delivery receipts help",
    "团队消息送达核对用法"
  ],
  "action": [
    "Match receipts",
    "核对回执"
  ],
  "verb": "audit",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Check team delivery receipts against queued messages and their intended targets.",
    "按团队消息和目标匹配送达记录，区分已记送达、尚无回执和孤立回执。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#85435c",
  "path": "M3 5h18v11H3zM3 6l9 6 9-6M10 19l2 2 3-3m1 1 2 2 3-3",
  "detail": [
    "See unpaired and repeated receipts by event number without opening the message body.",
    "按事件序号查看未配对和重复回执，不展开消息正文。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Uses version 2 team records in this session only. Receipt evidence does not prove that a person read a message. An absent receipt is inconclusive. It never resends a message.",
    "限本会话最近 2,048 条事件，排除分支继承记录。只使用当前会话可见的第二版团队事件。已记送达不代表已读，缺回执也不能断定投递失败。不会重新发送消息。"
  ]
}
