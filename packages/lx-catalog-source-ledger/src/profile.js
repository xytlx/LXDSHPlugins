// Generated from tooling/panels.json
export default {
  "id": "lx-catalog-source-ledger",
  "identity": "LXCatalogSourceLedger",
  "title": [
    "Catalog reconciliation",
    "多源目录缺项追踪"
  ],
  "intro": [
    "Compare two catalog snapshots by package path to distinguish missing entries and old links.",
    "按插件子目录核对两份市场快照，区分缺项、旧链接与重复记录。"
  ],
  "detail": [
    "Select reference and observed plugins.json or author index files. Filter by owner or path. Presence and source eligibility are separate.",
    "选择基准和实际目录，可用作者索引或 plugins.json。可按作者、路径筛选。收录口径须另外确认。"
  ],
  "command": "lxcattrace",
  "n": 101,
  "heading": [
    "Catalog reconciliation help",
    "多源目录缺项追踪用法"
  ],
  "path": "M2 4h8v16H2zM14 4h8v16h-8zM5 9h2m-2 5h2m10-5h2",
  "tone": "#106751",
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
    "expected": [
      {
        "url": "https://github.com/example/study/tree/main/packages/notes",
        "version": "1.0.0"
      },
      {
        "url": "https://github.com/example/study/tree/main/packages/plot",
        "version": "1.0.0"
      },
      {
        "url": "https://github.com/example/study/tree/main/packages/table",
        "version": "1.0.0"
      }
    ],
    "actual": [
      {
        "url": "https://github.com/example/study/tree/main/packages/notes",
        "version": "0.9.0"
      },
      {
        "url": "https://github.com/example/study/tree/main/packages/table",
        "version": "1.0.0"
      }
    ],
    "prefix": ""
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
    "Select reference and observed plugins.json or author index files. Filter by owner or path. Presence and source eligibility are separate.",
    "选择基准和实际目录，可用作者索引或 plugins.json。可按作者、路径筛选。收录口径须另外确认。"
  ],
  "modules": [],
  "allowEmpty": true
}
