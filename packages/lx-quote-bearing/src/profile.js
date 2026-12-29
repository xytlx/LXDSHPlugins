// Generated from tooling/panels.json
export default {
  "id": "lx-quote-bearing",
  "identity": "LXQuoteBearing",
  "version": "0.2.0",
  "command": "lxquote",
  "title": [
    "Quotation locator",
    "原话回查定位"
  ],
  "heading": [
    "Quotation locator help",
    "原话回查定位用法"
  ],
  "action": [
    "Locate",
    "定位"
  ],
  "verb": "find",
  "hint": [
    "Exact phrase to locate",
    "要定位的原话"
  ],
  "intro": [
    "Locate a quote by turn, event, text block, line and column in the active conversation.",
    "查找当前会话的用户和助手正文，按轮次列出事件、行列及空白差异。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "soil density",
  "history": true,
  "tone": "#0c6081",
  "path": "M3 5h5v5H4l2 3m5-8h5v5h-4l2 3M19 17a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1 3 3 2",
  "detail": [
    "Enter a phrase. Matches that differ only in spaces or line breaks get their own label.",
    "输入要查找的原话。空格或换行不同的命中会单独标记。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Searches direct user and assistant text only. Case sensitive, up to 256 characters per query and 2 Mi characters total. Non-overlapping hits, 16 locations shown. Columns count Unicode code points, not visual width or grapheme clusters.",
    "限本会话最近 2,048 条事件，排除分支继承记录。仅查用户与助手正文，区分大小写。短语最多 256 个字符，正文总预算 2 Mi 字符。按不重叠命中计数，展示 16 处位置。列按 Unicode 码点计算，不代表显示宽度或字形簇。"
  ]
}
