// Generated from tooling/panels.json
export default {
  "id": "lx-shared-time-window",
  "identity": "LXSharedTimeWindow",
  "version": "0.4.0",
  "command": "lxwindows",
  "title": [
    "Shared working hours",
    "跨时区协作窗口"
  ],
  "heading": [
    "Shared working hours help",
    "跨时区协作窗口用法"
  ],
  "action": [
    "Find times",
    "查找时段"
  ],
  "verb": "find",
  "hint": [
    "UTC date | zone hours | zone hours",
    "UTC 日期 | 时区与时段 | 时区与时段"
  ],
  "intro": [
    "Find common working minutes across time zones, including overnight and clock changes.",
    "按日期、多个时区和工作时段推算共同空档，跨日和夏令时切换按实际时刻处理，给出本地对照。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#5a4683",
  "path": "M12 3a9 9 0 1 1-.01 0M3 12h7m4 0h7M12 7v5l4 3",
  "detail": [
    "Choose a UTC calendar day. Enter each IANA zone and its repeating local hours. End times are exclusive.",
    "选择一个 UTC 日期，再输入各 IANA 时区及当地每日时段。不包含结束时刻。"
  ],
  "limits": [
    "2 to 8 zones, minute precision, years 2000–2099. Uses the host time zone database. No calendar access.",
    "2 至 8 个时区，精确到分钟，日期限 2000 至 2099 年。使用宿主时区库，不读取日历。"
  ],
  "example": "2027-01-15 | Asia/Shanghai 14:00-22:00 | Europe/Paris 09:00-17:00",
  "shared": [
    "limits"
  ],
  "guide": [
    [
      "Choose the UTC date that contains your call. Local dates use day/month. Windows crossing UTC midnight are clipped at the day boundary."
    ],
    [
      "选择通话所在的 UTC 日期。本地日期按日/月显示。跨越 UTC 午夜的区间按当天边界截取。"
    ]
  ]
}
