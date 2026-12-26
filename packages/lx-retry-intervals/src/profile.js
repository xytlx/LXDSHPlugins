// Generated from tooling/panels.json
export default {
  "id": "lx-retry-intervals",
  "identity": "LXRetryIntervals",
  "version": "0.2.0",
  "command": "lxretries",
  "title": [
    "Model retry intervals",
    "模型重试时间账"
  ],
  "heading": [
    "Model retry intervals help",
    "模型重试时间账用法"
  ],
  "action": [
    "Measure retries",
    "核对重试"
  ],
  "verb": "measure",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Compare planned model retry delays with observed starts, matched by retry ID.",
    "配对模型重试计划与实际开始事件，分开统计计划延迟、实测间隔和无起点重试。"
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
  "path": "M5 6a9 9 0 1 1-1 10M5 2v5h5M12 8v5l3 2",
  "detail": [
    "S is the model step. Each row compares the recorded delay with elapsed time.",
    "S 代表模型步骤。逐行核对重试计划与实际开始时间。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Pairs must agree on retry ID, turn, step and attempt. Skips missing and conflicting records. Durations come from the session clock and may include sleep or scheduling delays. Does not retry the request.",
    "限本会话最近 2,048 条事件，排除分支继承记录。按重试标识、回合、步骤和次数精确配对。缺项或冲突不计入时长。时间戳可能包含休眠与调度延迟，不会重试请求。"
  ]
}
