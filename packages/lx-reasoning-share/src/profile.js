// Generated from tooling/panels.json
export default {
  "id": "lx-reasoning-share",
  "identity": "LXReasoningShare",
  "version": "0.4.0",
  "command": "lxreasoning",
  "title": [
    "Reasoning token share",
    "思考用量占比看板"
  ],
  "heading": [
    "Reasoning token share help",
    "思考用量占比看板用法"
  ],
  "action": [
    "Plot shares",
    "查看占比"
  ],
  "verb": "inspect",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "Compare reasoning tokens with recorded output and separate zero, missing and inconsistent usage.",
    "显示每步已报告的思考与其他输出用量，区分明确为零、未报告和数据矛盾，不查看思考正文。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#5a4683",
  "path": "M10 4a8 8 0 1 0 10 10H10zM14 3v7h7a8 8 0 0 0-7-7",
  "detail": [
    "Inspect individual steps before relying on the aggregate. No reasoning text is needed.",
    "查看汇总前先检查各步的上报情况。无需读取思考正文。"
  ],
  "limits": [
    "Last 2,048 events. Includes only valid breakdowns. Zero output has no percentage.",
    "最近 2,048 个事件，仅合并有效的细分用量。零输出不计算百分比。"
  ],
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "dashboard": true,
  "shared": [
    "steps",
    "charts"
  ],
  "guide": [
    [
      "Select a row to see reported reasoning and remaining output counts. The aggregate is weighted by recorded output tokens.",
      "Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text."
    ],
    [
      "点开一行查看已报告的思考和其余输出量。汇总比例按有效输出量加权。",
      "点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。"
    ]
  ]
}
