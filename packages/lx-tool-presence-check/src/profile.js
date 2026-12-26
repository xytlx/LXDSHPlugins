// Generated from tooling/panels.json
export default {
  "id": "lx-tool-presence-check",
  "identity": "LXToolPresenceCheck",
  "command": "lxwhich",
  "title": [
    "Session tool lookup",
    "当前会话工具诊断"
  ],
  "heading": [
    "Session tool lookup help",
    "当前会话工具诊断用法"
  ],
  "action": [
    "Look up",
    "查询"
  ],
  "verb": "check",
  "hint": [
    "One tool name, e.g. read",
    "单个工具名，如 read"
  ],
  "intro": [
    "Check the tool entries exposed to the current agent without invoking a tool.",
    "在当前 Agent 的工具目录中确认原生入口、程序化入口与不可见状态。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "read",
  "requires": [
    "tools"
  ],
  "path": "M10 3a7 7 0 1 0 0 14 7 7 0 1 0 0-14Zm5 12 6 6M7 10l2 2 4-5",
  "tone": "#3d5289",
  "detail": [
    "Enter a tool name exactly. Check whether the session exposes it directly or offers run_code.",
    "输入准确工具名，查看本会话是否直接提供该工具或提供 run_code 入口。"
  ],
  "limits": [
    "Inspects names in the current agent’s root tool catalog only. For a program-only session, verify specific bindings in the active SDK. A visible entry can still be blocked by policy or missing configuration. No test execution or global catalog scan.",
    "仅检查当前 Agent 的根工具目录。程序化会话的具体绑定须核对生效中的 SDK。入口可见仍可能受权限或配置影响。不会试执行或扫描全局目录。"
  ]
}
