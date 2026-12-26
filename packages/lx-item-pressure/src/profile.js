// Generated from tooling/panels.json
export default {
  "id": "lx-item-pressure",
  "identity": "LXItemPressure",
  "version": "0.2.0",
  "command": "lxitems",
  "title": [
    "Request item budget",
    "请求条目预算"
  ],
  "heading": [
    "Request item budget help",
    "请求条目预算用法"
  ],
  "action": [
    "Count items",
    "统计条目"
  ],
  "verb": "count",
  "hint": [
    "Item limit, e.g. 1000",
    "条目上限，如 1000"
  ],
  "intro": [
    "Count active messages and content blocks separately against a chosen item limit.",
    "按当前可见请求消息及内容块分别计数，对照自定条目预算标出贡献最大的类型。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "1000",
  "tone": "#176154",
  "path": "M4 5h4v4H4zM4 15h4v4H4zM12 6h8m-8 3h5m-5 7h8m-8 3h5",
  "detail": [
    "Use an item count, not a token count. Review which message roles and blocks contribute most.",
    "填写条目上限，单位不是 token。查看主要消息角色和内容块类型。"
  ],
  "limits": [
    "Counts the current DSH message projection, up to 50,000 messages or 250,000 blocks. An adapter can merge, expand or omit items. Use this as an early estimate only, independent of token budgets.",
    "只统计 DSH 当前消息投影，最多 50,000 条消息或 250,000 个内容块。上游适配器可能合并、展开或省略条目。仅作预估，与 token 预算独立。"
  ]
}
