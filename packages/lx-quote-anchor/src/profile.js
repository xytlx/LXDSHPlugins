// Generated from tooling/panels.json
export default {
  "id": "lx-quote-anchor",
  "identity": "LXQuoteAnchor",
  "title": [
    "Quote relocation",
    "改稿前原文引用复位"
  ],
  "intro": [
    "Move a selected quote to its new line numbers only when its text remains unique.",
    "在新稿中重新定位原文区间，遇重复段落停止自动认领，导出可复制引用。"
  ],
  "detail": [
    "Enter a relative path and 1-based inclusive line range. Provide old and new UTF-8 text. Review ambiguous positions before editing.",
    "输入相对路径和起止行号，从 1 开始并包含末行。提供新旧两份文本，命中多处时请人工选择。"
  ],
  "command": "lxlinecite",
  "n": 107,
  "heading": [
    "Quote relocation help",
    "改稿前原文引用复位用法"
  ],
  "path": "M3 6h7v7H6l-2 5m10-12h7v7h-4l-2 5",
  "tone": "#593aaa",
  "states": {
    "recovered": [
      "Recovered",
      "已抢救"
    ],
    "invalid": [
      "Invalid",
      "损坏"
    ],
    "gap": [
      "Gap",
      "不连续"
    ],
    "duplicate": [
      "Duplicate",
      "重复"
    ],
    "verified": [
      "Verified",
      "相符"
    ],
    "missing": [
      "Missing",
      "缺失"
    ],
    "changed": [
      "Changed",
      "内容不同"
    ],
    "extra": [
      "Extra",
      "额外"
    ],
    "matched": [
      "Matched",
      "匹配"
    ],
    "included": [
      "Selected",
      "入选"
    ],
    "same": [
      "Identical",
      "同内容"
    ],
    "collision": [
      "Collision",
      "路径冲突"
    ],
    "conflict": [
      "Conflict",
      "冲突"
    ],
    "copy": [
      "Copy",
      "补件"
    ],
    "stale": [
      "Different",
      "不一致"
    ],
    "present": [
      "Present",
      "已收录"
    ],
    "common": [
      "Shared",
      "通用"
    ],
    "split": [
      "Split",
      "分开"
    ],
    "unknown": [
      "Unknown",
      "未知"
    ],
    "blocked": [
      "Blocked",
      "受限"
    ],
    "removed": [
      "Removed",
      "移除"
    ],
    "upstream": [
      "Upstream",
      "上游"
    ],
    "kept": [
      "Local",
      "本地"
    ],
    "active": [
      "Active",
      "已生效"
    ],
    "busy": [
      "In-use",
      "占用中"
    ],
    "restart": [
      "Restart",
      "待重启"
    ],
    "retry": [
      "Retry",
      "待复核"
    ],
    "review": [
      "Review",
      "人工确认"
    ],
    "done": [
      "Done",
      "已完成"
    ],
    "repeat": [
      "Repeat",
      "连续失败"
    ],
    "single": [
      "Single",
      "单次失败"
    ],
    "measured": [
      "Timed",
      "已计时"
    ],
    "total": [
      "Total",
      "总计"
    ],
    "capacity": [
      "Capacity",
      "容量"
    ],
    "assigned": [
      "Assigned",
      "已归属"
    ],
    "overlap": [
      "Overlap",
      "重叠"
    ],
    "independent": [
      "Separate",
      "独立"
    ],
    "nested": [
      "Absent",
      "缺少嵌套仓"
    ],
    "uninitialized": [
      "Uninitialized",
      "未初始化"
    ],
    "mismatch": [
      "Mismatch",
      "指针不符"
    ],
    "deleted": [
      "Deleted",
      "已删除"
    ],
    "ignored": [
      "Ignored",
      "已忽略"
    ],
    "found": [
      "Found",
      "已找到"
    ],
    "unseen": [
      "Unseen",
      "未检出"
    ],
    "fixed": [
      "Revised",
      "已修订"
    ],
    "ambiguous": [
      "Ambiguous",
      "多处命中"
    ]
  },
  "sample": {
    "path": "notes.md",
    "text": "North\nStation B\nSouth",
    "to": 2,
    "current": "Summary\nDraft\nNorth\nStation B\nSouth",
    "from": 2
  },
  "verb": "demo",
  "noInput": true,
  "hint": [
    "",
    ""
  ],
  "action": [
    "Run",
    "运行"
  ],
  "version": "0.5.0",
  "retain": [
    "Only language is saved.",
    "仅保存语言。"
  ],
  "limits": [
    "Enter a relative path and 1-based inclusive line range. Provide old and new UTF-8 text. Review ambiguous positions before editing.",
    "输入相对路径和起止行号，从 1 开始并包含末行。提供新旧两份文本，命中多处时请人工选择。"
  ],
  "modules": [],
  "allowEmpty": true
}
