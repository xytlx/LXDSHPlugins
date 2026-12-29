// Generated from tooling/panels.json
export default {
  "id": "lx-move-reconcile",
  "identity": "LXMoveReconcile",
  "title": [
    "Workspace move audit",
    "跨盘迁移防覆盖与对账"
  ],
  "intro": [
    "Reconcile multiple source folders against a destination without overwriting anything.",
    "多源目录合并前后核对目标，列出碰撞、差异与安全补件清单。"
  ],
  "detail": [
    "Select two source folders and a destination or compare JSON file maps. Collisions and duplicate sources require manual review.",
    "选两个源目录和一个目标，或导入 JSON 文件清单。重名或同内容多来源需要人工裁决。"
  ],
  "command": "lxmovecheck",
  "n": 115,
  "heading": [
    "Workspace move audit help",
    "跨盘迁移防覆盖与对账用法"
  ],
  "path": "M4 4v4c0 4 8 4 8 8v5M20 4v4c0 4-8 4-8 8m-4 1 4 4 4-4",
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
    "sources": [
      {
        "root": "West",
        "files": {
          "A.png": "8a",
          "old.md": "b4",
          "data.csv": "30"
        }
      },
      {
        "root": "East",
        "files": {
          "a.png": "73",
          "new.csv": "99"
        }
      }
    ],
    "target": {
      "old.md": "b4",
      "data.csv": "5e"
    }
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
    "Select two source folders and a destination or compare JSON file maps. Collisions and duplicate sources require manual review.",
    "选两个源目录和一个目标，或导入 JSON 文件清单。重名或同内容多来源需要人工裁决。"
  ],
  "modules": [],
  "allowEmpty": true
}
