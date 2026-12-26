// Generated from tooling/panels.json
export default {
  "id": "lx-tool-latency-log",
  "identity": "LXToolLatencyLog",
  "command": "lxtiming",
  "title": [
    "Tool timings",
    "工具耗时与失败统计"
  ],
  "heading": [
    "Tool timings help",
    "工具耗时与失败统计用法"
  ],
  "action": [
    "Refresh",
    "刷新"
  ],
  "verb": "check",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Rank completed tool calls by cumulative time and count failures in the current session.",
    "按当前会话记录工具耗时、调用与失败次数，可清空。"
  ],
  "retain": [
    "Session counters are held in memory and disappear on reload. No arguments, return content, call identifiers or messages are retained. Only the language setting persists.",
    "按会话在内存中计数，重启即消失。不保留参数、输出、调用标识或消息正文。仅持久保存语言。"
  ],
  "example": "",
  "noInput": true,
  "requires": [
    "tools"
  ],
  "path": "M4 4v16h16M8 16v-5m5 5V6m5 10V9",
  "tone": "#286059",
  "extra": [
    [
      "clear",
      "Reset counters",
      "清空统计"
    ]
  ],
  "detail": [
    "Use a tool in this session, then refresh. The totals include observed nested calls.",
    "在本会话使用工具后刷新。累计时长包含观察到的嵌套调用。"
  ],
  "limits": [
    "Measures completed tools/execute callbacks since activation or reset. Calls stopped earlier by policy may be absent. Durations can overlap or nest. The sum is not elapsed session time. Reports the busiest 20 names, with a cap on distinct entries. Clearing also excludes calls already in flight.",
    "统计启用或重置后完成的 tools/execute 回调。更早被权限拦下的调用可能不在内。并发和嵌套耗时会重叠，合计不能视为会话实际用时。展示累计耗时前 20 名，限制工具名总量。清空时排除尚未结束的旧调用。"
  ],
  "allowEmpty": true
}
