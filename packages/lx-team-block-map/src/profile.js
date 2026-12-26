// Generated from tooling/panels.json
export default {
  "id": "lx-team-block-map",
  "identity": "LXTeamBlockMap",
  "version": "0.2.0",
  "command": "lxblocks",
  "title": [
    "Team task dependencies",
    "任务依赖排查"
  ],
  "heading": [
    "Team task dependencies help",
    "任务依赖排查用法"
  ],
  "action": [
    "Trace blockers",
    "查依赖"
  ],
  "verb": "trace",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Check team task prerequisites for open chains, missing tasks and cycles.",
    "从最新团队任务快照提取依赖，列出可启动项、阻塞链、缺失引用与循环。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#475634",
  "path": "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  "detail": [
    "Read the latest visible revision for each task and use @ to locate the event.",
    "按任务核对最新可见修订，利用 @ 后的序号定位事件。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Version 2 team task records only. At most 1,000 tasks, 16,000 listed links and two million traversal steps. Readiness describes recorded dependencies only. Removed or unseen tasks need review. No scheduling, task changes or write-scope checks.",
    "限本会话最近 2,048 条事件，排除分支继承记录。只检查第二版团队事件。上限为 1,000 个任务、16,000 条依赖和 200 万次遍历步骤。可开始只表示可见依赖满足，已删除或未见的前置任务需另查。不会调度或改动任务，不判断写入范围。"
  ]
}
