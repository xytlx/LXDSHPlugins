// Generated from tooling/panels.json
export default {
  "id": "lx-delivery-trail",
  "identity": "LXDeliveryTrail",
  "version": "0.2.0",
  "command": "lxsent",
  "title": [
    "Presented file history",
    "交付文件回溯"
  ],
  "heading": [
    "Presented file history help",
    "交付文件回溯用法"
  ],
  "action": [
    "List deliveries",
    "查看交付"
  ],
  "verb": "list",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Group recorded file deliveries and flag repeated and same-name paths.",
    "按宿主交付事件整理最近文件、重复交付次数和同名异路径提示。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#176154",
  "path": "M5 3h9l5 5v5M14 3v5h5M5 3v17h7M8 12h5m-5 4h3M15 18h7m-3-3 3 3-3 3",
  "detail": [
    "See the last recorded turn for each path. Only the filename appears in the result.",
    "查看每条路径最近的交付回合，报告中只显示文件名。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Uses presented-file events, up to 5,000 entries. Compares recorded paths after normalizing slashes, without opening them. It cannot prove a download, a current file version or actual file identity. Long labels may be shortened.",
    "限本会话最近 2,048 条事件，排除分支继承记录。读取文件呈交事件，最多 5,000 项。统一斜杠后按记录路径归并，不打开文件。不能证明下载成功、文件版本或文件实际身份。过长名称可能缩略。"
  ]
}
