// Generated from tooling/panels.json
export default {
  "id": "lx-clause-buoy",
  "identity": "LXClauseBuoy",
  "version": "0.2.0",
  "command": "lxclauses",
  "title": [
    "Constraint retention",
    "压缩约束保真"
  ],
  "heading": [
    "Constraint retention help",
    "压缩约束保真用法"
  ],
  "action": [
    "Trace phrases",
    "核对短语"
  ],
  "verb": "match",
  "hint": [
    "Phrase 1 | Phrase 2",
    "短语一 | 短语二"
  ],
  "intro": [
    "Trace exact user phrases through successive compaction summaries.",
    "以用户指定短语核对近期多次摘要及被覆盖的原话，标记字面变化。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "keep units | draft only",
  "history": true,
  "tone": "#65428b",
  "path": "M8 5H5v14h3M16 5h3v14h-3M9 9h6M9 12h4M9 15h2",
  "detail": [
    "Enter up to eight phrases separated by |. Follow each number from older to newer summaries.",
    "输入最多 8 条短语，用 | 分隔。按编号从旧到新查看命中变化。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Each phrase is case sensitive and limited to 160 characters. Compares direct user text and up to six summaries with recorded coverage. Searches at most 2 Mi characters. Reworded constraints can still be valid. It does not restore context.",
    "限本会话最近 2,048 条事件，排除分支继承记录。每条短语上限 160 个字符，区分大小写。核对用户正文及最多 6 次有覆盖证据的摘要，文本总预算 2 Mi 字符。未逐字命中不表示约束失效，不会恢复上下文。"
  ]
}
