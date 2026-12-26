// Generated from tooling/panels.json
export default {
  "id": "lx-usage-sources",
  "identity": "LXUsageSources",
  "version": "0.2.0",
  "command": "lxusageparts",
  "title": [
    "Usage by source",
    "用量来源对账"
  ],
  "heading": [
    "Usage by source help",
    "用量来源对账用法"
  ],
  "action": [
    "Reconcile",
    "核对用量"
  ],
  "verb": "sum",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Reconcile known input and output counts across replies, summaries and other recorded requests.",
    "按当前日志的回复、压缩和其他有记录来源分列已上报用量，标出缺失记录。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#65428b",
  "path": "M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6M9 12h2m3 0h1M9 16h6",
  "detail": [
    "See which records have both counts and which cannot be added safely.",
    "查看哪些记录同时报告输入和输出，哪些不能可靠计入。"
  ],
  "limits": [
    "Only the last 2,048 own events. DSH reports fresh input, cache reads and cache writes separately. Input uses the reported total less output or the sum of available buckets. A partial sum is labeled. Missing calls, child sessions and pricing are outside the total.",
    "仅核对本会话最近 2,048 条自身事件。DSH 分列未缓存输入、缓存读与写。优先用已报总量减输出，否则合计已知分项，缺项会标注下限。不推算未报调用、子会话或费用。"
  ],
  "shared": [
    "usage"
  ]
}
