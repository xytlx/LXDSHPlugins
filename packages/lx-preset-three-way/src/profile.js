// Generated from tooling/panels.json
export default {
  "id": "lx-preset-three-way",
  "identity": "LXPresetThreeWay",
  "title": [
    "Three-way preset merge",
    "预设三方迁移"
  ],
  "intro": [
    "Carry local edits into updated structured presets and separate conflicts before applying anything.",
    "对照新旧默认值与本地设置，生成保留个人修改的预设草稿和冲突表。"
  ],
  "detail": [
    "Supply three JSON objects keyed by ID or arrays of unique IDs. Values merge as units. Review ordering, deletions and conflicts manually.",
    "提供三份按标识索引的 JSON 对象或唯一 id 数组。逐项整体合并，顺序、删除和冲突须人工复核。"
  ],
  "command": "lxweave",
  "n": 103,
  "heading": [
    "Three-way preset merge help",
    "预设三方迁移用法"
  ],
  "path": "M4 3v4c0 4 8 4 8 8M20 3v4c0 4-8 4-8 8M12 3v18m-4-4 4 4 4-4",
  "tone": "#006373",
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
    "base": {
      "limit": 2,
      "model": "A",
      "old": 1
    },
    "mine": {
      "limit": 3,
      "model": "B",
      "old": 1
    },
    "next": {
      "limit": 2,
      "model": "C",
      "filter": true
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
    "Supply three JSON objects keyed by ID or arrays of unique IDs. Values merge as units. Review ordering, deletions and conflicts manually.",
    "提供三份按标识索引的 JSON 对象或唯一 id 数组。逐项整体合并，顺序、删除和冲突须人工复核。"
  ],
  "modules": [],
  "allowEmpty": true
}
