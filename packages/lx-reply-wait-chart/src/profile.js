// Generated from tooling/panels.json
export default {
  "id": "lx-reply-wait-chart",
  "identity": "LXReplyWaitChart",
  "version": "0.4.0",
  "command": "lxlatency",
  "title": [
    "First response latency",
    "首字等待分布看板"
  ],
  "heading": [
    "First response latency help",
    "首字等待分布看板用法"
  ],
  "action": [
    "Check waits",
    "核对等待"
  ],
  "verb": "measure",
  "hint": [
    "Time budget in ms",
    "等待预算毫秒数"
  ],
  "intro": [
    "Compare first-token waits against a budget and locate slow streaks and the nearest-rank P95.",
    "对照首字等待预算，显示超标时长、连续超标区间与 P95，区分重试和计时缺失。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#235a40",
  "path": "M12 5a8 8 0 1 1-.01 0M9 2h6m-3 0v3m0 8 4-4M4 13h3",
  "detail": [
    "Enter milliseconds. A wait exactly on the budget is within it. Look for missing or retried steps before drawing conclusions.",
    "输入毫秒数。恰好达到预算仍算达标，分析前请复核缺失或重试步骤。"
  ],
  "limits": [
    "Last 2,048 events. P95 uses valid non-retried measurements. Time to first token can include reasoning.",
    "最近 2,048 个事件。P95 只用有效且无重试的测量值。首个词元可能属于思考阶段。"
  ],
  "example": "2500",
  "history": true,
  "dashboard": true,
  "shared": [
    "steps",
    "charts"
  ],
  "guide": [
    [
      "Select a row to see the budget difference and the current streak. Missing and retried steps interrupt the streak.",
      "Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text."
    ],
    [
      "点开一行查看相对预算的差值和当前连续超出次数。缺失和重试步骤会中止连续计数。",
      "点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。"
    ]
  ]
}
