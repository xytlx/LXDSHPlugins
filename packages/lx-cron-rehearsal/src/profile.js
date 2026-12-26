// Generated from tooling/panels.json
export default {
  "id": "lx-cron-rehearsal",
  "identity": "LXCronRehearsal",
  "command": "lxcron",
  "title": [
    "Schedule preview",
    "定时规则时区预演"
  ],
  "heading": [
    "Schedule preview help",
    "定时规则时区预演用法"
  ],
  "action": [
    "Preview",
    "预演"
  ],
  "verb": "check",
  "hint": [
    "0 9 * * 1-5 | Asia/Shanghai",
    "0 9 * * 1-5 | Asia/Shanghai"
  ],
  "intro": [
    "Preview the next five scheduled times in a chosen time zone and UTC.",
    "输入五段 Cron 和 IANA 时区，计算未来触发点并列出 UTC。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "0 9 * * 1-5 | Asia/Shanghai",
  "path": "M3 6h18v15H3zM3 10h18M7 3v5m10-5v5m-5 5v3l3 1",
  "tone": "#384b83",
  "detail": [
    "Enter five numeric Cron fields, then | and an IANA time zone. Times start after now.",
    "输入五段数字 Cron 表达式，以 | 分隔 IANA 时区。从当前时刻向后预演。"
  ],
  "limits": [
    "Uses the installed DSH time library. Supports the Host’s numeric five-field Cron syntax and UTC or Area/Location zones. The Host skips missing local times and uses the earlier occurrence for an overlap. Checks calendar matches only. It does not create tasks or predict delivery delays, quotas or missed runs.",
    "调用本机 DSH 时间库，支持宿主的五段数字 Cron 与 UTC 或地区/城市时区。遇夏令时跳过不存在的时间，重复时刻取较早的一次。只预演日历匹配，不创建任务、不预测实际延迟、配额和漏跑。"
  ],
  "timeUtility": true
}
