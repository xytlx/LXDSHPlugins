// Generated from tooling/panels.json
export default {
  "id": "lx-session-seams",
  "identity": "LXSessionSeams",
  "command": "lxlog",
  "title": [
    "Session log check",
    "会话日志连续性检查"
  ],
  "heading": [
    "Session log check help",
    "会话日志连续性检查用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "session-copy.jsonl",
    "会话副本.jsonl"
  ],
  "intro": [
    "Check a copy of an uncompressed DSH session log for broken lines, sequence gaps and a partial tail.",
    "检查用户指定的未压缩 JSONL 副本，给出坏行、序号和结构提示。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "copy.jsonl",
  "files": true,
  "path": "M5 3h14v18H5zM8 7h8M8 11h3m3 0h2M8 15h8m-4-6v4",
  "tone": "#305563",
  "detail": [
    "Use an offline UTF-8 .jsonl copy, never the live log. No event text is printed.",
    "使用离线 UTF-8 的 .jsonl 副本，请勿使用运行中的日志。不显示消息正文。"
  ],
  "limits": [
    "Up to 8 MiB or 100,000 physical lines. Checks the common DSH format 4 header, event envelope, dense sequence numbers from zero and final LF. Does not validate event payloads, recovery semantics, migrations or compressed logs. A clean result does not guarantee the log can be restored.",
    "上限 8 MiB 或 10 万个物理行。核对 DSH 格式 4 的常用头字段、事件外层结构、从 0 连续的序号和行末 LF。不检验事件正文、恢复语义、格式迁移和压缩日志。未发现异常不保证可恢复。"
  ],
  "tool": "lx_log_check"
}
