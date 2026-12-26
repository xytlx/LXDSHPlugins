// Generated from tooling/panels.json
export default {
  "id": "lx-todo-reprise",
  "identity": "LXTodoReprise",
  "version": "0.2.0",
  "command": "lxtodos",
  "title": [
    "Unfinished task changes",
    "待办断点比对"
  ],
  "heading": [
    "Unfinished task changes help",
    "待办断点比对用法"
  ],
  "action": [
    "Compare lists",
    "比对清单"
  ],
  "verb": "compare",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Compare the two latest task lists to find missing, reopened and still-active tasks.",
    "比较最近两次待办快照，定位消失、重开、停滞和重复的任务序号。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#225383",
  "path": "M4 4h16v16H4zM8 3v3m8-3v3M7 10l2 2 3-4m2 3h3M7 16h4m3 0h3",
  "detail": [
    "Read the old and new row numbers without copying task contents into the report.",
    "查看前后序号。报告中不重复列出待办正文。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Matches identical task text, preferring unchanged states. An edited task can look removed and newly added. Repeated text is flagged. Checks up to 2,000 items per snapshot and 4,096 characters per item.",
    "限本会话最近 2,048 条事件，排除分支继承记录。按完全相同的待办内容匹配，优先对应状态未变项。改名可能表现为先删后加，同文条目会标明。每份快照最多 2,000 项，每项最多 4,096 个字符。"
  ]
}
