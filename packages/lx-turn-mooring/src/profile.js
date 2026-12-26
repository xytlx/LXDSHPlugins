// Generated from tooling/panels.json
export default {
  "id": "lx-turn-mooring",
  "identity": "LXTurnMooring",
  "version": "0.2.0",
  "command": "lxturns",
  "title": [
    "Interrupted turns",
    "中断回合定位"
  ],
  "heading": [
    "Interrupted turns help",
    "中断回合定位用法"
  ],
  "action": [
    "Check turns",
    "核对回合"
  ],
  "verb": "inspect",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Find interrupted turns, missing endings and replies without visible text.",
    "核对回合起止、可见回复与结束原因，标出缺末尾或没有可见文字的轮次。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#165e60",
  "path": "M20 12a8 8 0 1 1-2.35-5.66L20 8M20 3v5h-5M10 9v6m4-6v6",
  "detail": [
    "Read from the latest turn back. T is the turn and @ is its event number.",
    "从最近一次往回看。T 表示回合，@ 表示事件序号。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Checks recorded assistant text blocks, not whether the screen rendered them. An active turn can look unfinished. No replay, model request or automatic recovery.",
    "限本会话最近 2,048 条事件，排除分支继承记录。只核对已记录的助手文本块。无法判断屏幕是否成功渲染。进行中的回合也可能没有结尾。不会重放、请求模型或自动恢复。"
  ]
}
