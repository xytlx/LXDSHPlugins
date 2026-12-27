// Generated from tooling/panels.json
export default {
  "id": "lx-decode-rate-trend",
  "identity": "LXDecodeRateTrend",
  "version": "0.4.0",
  "command": "lxrates",
  "title": [
    "Generation speed trend",
    "生成速度趋势看板"
  ],
  "heading": [
    "Generation speed trend help",
    "生成速度趋势看板用法"
  ],
  "action": [
    "Plot rates",
    "查看速率"
  ],
  "verb": "showrates",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "Compare recorded output rates and a time-weighted aggregate across session steps.",
    "按会话步骤呈现输出速率走势与加权均值，分开缺失数据和含重试样本，点选查看时间范围。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#50577d",
  "path": "M3 19h18M3 15l5-6 4 4 8-9m-5 0h5v5",
  "detail": [
    "Use the bars to find slow steps. Inspect the event number and measured interval before comparing another model.",
    "用条形图定位慢步骤，对比模型前请先核对事件号和测量区间。"
  ],
  "limits": [
    "Last 2,048 events. Only measured decode intervals with recorded usage. Retried steps are separate.",
    "最近 2,048 个事件，仅统计有用量和有效解码时长的步骤。重试步骤单列。"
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
      "Select a row for its token count and recorded UTC interval. The overall rate divides summed tokens by summed decode time.",
      "Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text."
    ],
    [
      "点开一行可查看词元数量与 UTC 时间范围。整体速率按总词元数除以总解码时间。",
      "点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。"
    ]
  ]
}
