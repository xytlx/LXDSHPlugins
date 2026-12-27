// Generated from tooling/panels.json
export default {
  "id": "lx-tool-recovery-runs",
  "identity": "LXToolRecoveryRuns",
  "version": "0.4.0",
  "command": "lxrecoveries",
  "title": [
    "Tool recovery streaks",
    "工具故障恢复看板"
  ],
  "heading": [
    "Tool recovery streaks help",
    "工具故障恢复看板用法"
  ],
  "action": [
    "Trace recovery",
    "追踪恢复"
  ],
  "verb": "scan",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "Find runs of tool failures and the next recorded success for the same tool.",
    "按工具梳理连续失败、后续首次成功和仍未见成功的区间，给出可回查的事件号。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#176375",
  "path": "M3 7l4 4 4-4m-8 4 4-4 4 4m1 4 3 3 6-8M4 19h4",
  "detail": [
    "Review the event ranges by tool. A later success may belong to a different request.",
    "按工具复核事件范围。后续成功可能来自另一项请求。"
  ],
  "limits": [
    "Last 2,048 session events. Groups by exact tool name and observed result order, regardless of arguments.",
    "最近 2,048 个会话事件。按确切工具名和结果顺序归组，不比较参数。"
  ],
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "dashboard": true,
  "shared": [
    "charts"
  ],
  "guide": [
    [
      "Open a row to see the first failure, last failure and any later success. A new success need not concern the original input.",
      "Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text."
    ],
    [
      "展开一行查看首个失败、末次失败和后续成功事件。后续成功可能对应不同输入。",
      "点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。"
    ]
  ]
}
