// Generated from tooling/panels.json
export default {
  "id": "lx-call-refrain",
  "identity": "LXCallRefrain",
  "version": "0.2.0",
  "command": "lxcycles",
  "title": [
    "Repeated tool sequences",
    "重复工具序列定位"
  ],
  "heading": [
    "Repeated tool sequences help",
    "重复工具序列定位用法"
  ],
  "action": [
    "Find repeats",
    "查重复"
  ],
  "verb": "find",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Find repeated tool-name sequences within a single turn and count failed or missing results.",
    "在同一回合识别连续重复的工具名称序列，列出周期、重复轮数和失败数。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#206248",
  "path": "M4 11V8a3 3 0 0 1 3-3h11l-3-3m3 3-3 3M20 13v3a3 3 0 0 1-3 3H6l3 3m-3-3 3-3M8 12h2m4 0h2",
  "detail": [
    "Inspect the shortest repeating pattern and follow its first event. Arguments remain private.",
    "查看最短重复序列及起始事件，不展示工具参数。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Looks for three or more consecutive repetitions of one to twelve names in a turn. Chooses the shortest pattern and skips overlapping runs. Different arguments can explain the same pattern. It never blocks a tool or infers a deadlock.",
    "限本会话最近 2,048 条事件，排除分支继承记录。在同一回合寻找由 1 到 12 个工具名组成且连续出现至少三轮的序列。优先最短周期，跳过重叠段。参数不同可能造成正常重复。不阻止调用，不认定死循环。"
  ]
}
