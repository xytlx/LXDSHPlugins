// Generated from tooling/panels.json
export default {
  "id": "lx-change-origin-bands",
  "identity": "LXChangeOriginBands",
  "title": [
    "Concurrent edit review",
    "并发改动分离评审"
  ],
  "intro": [
    "Separate uniquely supported changes from overlaps and unattributed edits.",
    "用基准、路径和差异内容复核并发会话的改动归属，单列重叠和未知项。"
  ],
  "detail": [
    "Use a diff list and per-session evidence. Match exact base, path and patch. A timestamp alone cannot establish authorship.",
    "输入差异列表和各会话证据，仅按基准、路径与差异原文精确匹配。无法单凭时间戳认领。"
  ],
  "command": "lxwhochanged",
  "n": 118,
  "heading": [
    "Concurrent edit review help",
    "并发改动分离评审用法"
  ],
  "path": "M3 4h8v11H3zM13 9h8v11h-8zM6 8h2m8 8h2",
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
    "diff": [
      {
        "id": "A",
        "base": "v1",
        "path": "src/a.js",
        "patch": "+run()"
      },
      {
        "id": "B",
        "base": "v1",
        "path": "src/b.js",
        "patch": "+test()"
      }
    ],
    "evidence": [
      {
        "session": "A1",
        "base": "v1",
        "path": "src/a.js",
        "patch": "+run()"
      },
      {
        "session": "B1",
        "base": "v1",
        "path": "src/b.js",
        "patch": "+test()"
      },
      {
        "session": "B2",
        "base": "v1",
        "path": "src/b.js",
        "patch": "+test()"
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
    "Use a diff list and per-session evidence. Match exact base, path and patch. A timestamp alone cannot establish authorship.",
    "输入差异列表和各会话证据，仅按基准、路径与差异原文精确匹配。无法单凭时间戳认领。"
  ],
  "modules": [],
  "allowEmpty": true
}
