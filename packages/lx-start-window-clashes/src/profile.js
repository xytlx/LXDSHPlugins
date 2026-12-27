// Generated from tooling/panels.json
export default {
  "id": "lx-start-window-clashes",
  "identity": "LXStartWindowClashes",
  "version": "0.4.0",
  "command": "lxoverlaps",
  "title": [
    "Schedule overlaps",
    "任务启动冲突预警"
  ],
  "heading": [
    "Schedule overlaps help",
    "任务启动冲突预警用法"
  ],
  "action": [
    "Find overlaps",
    "查找冲突"
  ],
  "verb": "check",
  "hint": [
    "Occupancy in minutes",
    "占用分钟数"
  ],
  "intro": [
    "Estimate peak concurrency for the next start of each active schedule.",
    "读取宿主活动计划的下一次启动时间，按自选占用时长计算冲突组和并发峰值，不读取提示正文用于展示。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#17685c",
  "path": "M4 5h10v6H4zm6 8h10v6H10zM10 3v18m4-18v18",
  "detail": [
    "Enter an assumed duration in minutes. Compare the overlapping groups by task number and UTC start.",
    "输入假设占用分钟数，按任务序号和 UTC 开始时间复核冲突组。"
  ],
  "limits": [
    "1 to 1,440 minutes and up to 5,000 visible schedules. Touching endpoints do not overlap. Assumes no delayed execution.",
    "1 至 1,440 分钟，最多 5,000 个可见计划。相接端点不算重叠，未计入延迟执行。"
  ],
  "example": "30",
  "requires": [
    "schedule"
  ],
  "shared": [
    "schedules"
  ],
  "guide": [
    [
      "Numbers refer to the current list order. A group may form a chain. Only the peak counts simultaneous starts within the occupancy window."
    ],
    [
      "编号按当前列表顺序。冲突组可能形成链条，峰值才代表占用时段内同时运行的最大数量。"
    ]
  ]
}
