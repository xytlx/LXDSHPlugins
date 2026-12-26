// Generated from tooling/panels.json
export default {
  "id": "lx-schedule-gaps",
  "identity": "LXScheduleGaps",
  "version": "0.2.0",
  "command": "lxgaps",
  "title": [
    "Scheduled delivery gaps",
    "定时投递缺口核对"
  ],
  "heading": [
    "Scheduled delivery gaps help",
    "定时投递缺口核对用法"
  ],
  "action": [
    "Match times",
    "核对投递"
  ],
  "verb": "match",
  "hint": [
    "Schedule.json | seconds",
    "清单.json | 容差秒数"
  ],
  "intro": [
    "Match expected and recorded delivery times once each to locate missed and extra events.",
    "对照计划和实到时间清单，在容差内一对一配对，列出漏记、延迟和额外投递。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "schedule.json | 300",
  "files": true,
  "tool": "lx_schedule_gaps",
  "tone": "#85435c",
  "path": "M3 5h18v15H3zM7 3v5m10-5v5M3 10h18M7 15h2m3 0h1m3 0h1",
  "detail": [
    "Use JSON with planned and received arrays. Add | and a tolerance in seconds, default 300.",
    "使用含 planned 和 received 两组时间的 JSON，| 后可填容差秒数，默认 300。"
  ],
  "limits": [
    "Up to 1 MiB and 5,000 ISO 8601 timestamps on each side. Seconds and a zone are required. Rows are numbered from 1. Each sorted plan takes the earliest eligible unused receipt in a symmetric 0–86,400 second window. This maximizes chronological matches, not nearest-time accuracy. Duplicate rows count separately. No scheduling or replay.",
    "文件不超过 1 MiB，每侧最多 5,000 个带秒与时区的 ISO 时间。行号从 1 起算。按时间排序，在前后 0–86,400 秒容差内取最早可用回执，以配对数为先，不保证时间距离最小。重复行分别计数。不创建或补跑任务。"
  ],
  "guide": [
    [
      "Save a local log excerpt as `schedule.json`. The two timestamps below differ by 35 seconds.",
      "",
      "```json",
      "{\"planned\":[\"2026-06-01T09:00:00+08:00\"],\"received\":[\"2026-06-01T01:00:35Z\"]}",
      "```"
    ],
    [
      "将日志摘录另存为 `schedule.json`。上方两个时间换算后相差 35 秒。"
    ]
  ]
}
