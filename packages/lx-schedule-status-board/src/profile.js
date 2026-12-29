// Generated from tooling/panels.json
export default {
  "id": "lx-schedule-status-board",
  "identity": "LXScheduleStatusBoard",
  "version": "0.4.0",
  "command": "lxschedules",
  "title": [
    "Automation inventory",
    "自动化任务总览"
  ],
  "heading": [
    "Automation inventory help",
    "自动化任务总览用法"
  ],
  "action": [
    "Show status",
    "查看状态"
  ],
  "verb": "summarize",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "See active, paused and ended schedules by status and target without reading prompt text into the report.",
    "显示各类计划的活动、暂停、结束和目标类型分布，按状态筛选近期任务，隐藏提示正文。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#653998",
  "path": "M4 5h16v15H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2",
  "detail": [
    "Use the status controls to narrow the list. Task numbers refer to this scan and change when the host list changes.",
    "通过状态筛选计划。任务序号只对本次扫描有效，宿主列表变化后会改变。"
  ],
  "limits": [
    "Up to 5,000 local schedule records. UTC times. A missing next run is never inferred from the text.",
    "最多 5,000 个本地计划，时间按 UTC 显示。缺少下次运行时间时不从文字猜测。"
  ],
  "noInput": true,
  "allowEmpty": true,
  "requires": [
    "schedule"
  ],
  "dashboard": true,
  "shared": [
    "schedules",
    "charts"
  ],
  "guide": [
    [
      "Active bars show minutes until the next scheduled UTC instant, with zero for due or overdue. Paused and ended entries have no countdown.",
      "Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text."
    ],
    [
      "活动计划的条形表示距下次 UTC 时间的分钟数，已到期或逾期显示零。暂停和结束项不显示倒计时。",
      "点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。"
    ]
  ]
}
