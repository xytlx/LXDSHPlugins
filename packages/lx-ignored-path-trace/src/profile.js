// Generated from tooling/panels.json
export default {
  "id": "lx-ignored-path-trace",
  "identity": "LXIgnoredPathTrace",
  "title": [
    "Search omission review",
    "文件漏搜与误报删除定位"
  ],
  "intro": [
    "Distinguish deletion, ignored paths and incomplete file searches using explicit evidence.",
    "结合存在性、跟踪状态与忽略规则，区分真删除、被忽略和漏搜。"
  ],
  "detail": [
    "Use boolean evidence and Git rule locations. Omit unavailable fields. A missing search result is not proof of deletion.",
    "采用布尔值和 Git 规则位置，缺失证据请省略。搜索缺项不能证明已删除。"
  ],
  "command": "lxwhyhide",
  "n": 117,
  "heading": [
    "Search omission review help",
    "文件漏搜与误报删除定位用法"
  ],
  "path": "M16 10a6 6 0 1 0-12 0 6 6 0 0 0 12 0m-2 5 6 6M7 10h6",
  "tone": "#2253a0",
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
    "paths": [
      {
        "path": "temp.txt",
        "exists": true,
        "tracked": false,
        "rule": ".gitignore:8:*.txt"
      },
      {
        "path": "old.md",
        "before": true,
        "exists": false
      },
      {
        "path": "main.js",
        "exists": true,
        "found": true
      },
      {
        "path": "app.bin"
      }
    ]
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
    "Use boolean evidence and Git rule locations. Omit unavailable fields. A missing search result is not proof of deletion.",
    "采用布尔值和 Git 规则位置，缺失证据请省略。搜索缺项不能证明已删除。"
  ],
  "modules": [],
  "allowEmpty": true
}
