// Generated from tooling/panels.json
export default {
  "id": "lx-update-remainder",
  "identity": "LXUpdateRemainder",
  "title": [
    "Update follow-up",
    "插件更新失败续办单"
  ],
  "intro": [
    "Resume a failed batch review with loaded versions, install outcomes and rollback sources.",
    "核实批量升级后的实际加载版本，整理未生效项与回退来源。"
  ],
  "detail": [
    "Supply the last snapshot per plugin with its target, actual loaded version and source. No automatic installs or restarts.",
    "提供每款插件的目标版本、最新加载版本和来源。仅生成后续操作单，不执行安装和重启。"
  ],
  "command": "lxupdateplan",
  "n": 112,
  "heading": [
    "Update follow-up help",
    "插件更新失败续办单用法"
  ],
  "path": "M4 6h8m-8 6h6m-6 6h6m4-3 4 4 4-4M18 5v14",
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
    "updates": [
      {
        "id": "atlas",
        "want": "2",
        "loaded": "2"
      },
      {
        "id": "reports",
        "want": "3",
        "loaded": "2",
        "source": "archive",
        "previous": "2",
        "error": "bundle-in-use"
      },
      {
        "id": "search",
        "want": "1.1"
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
    "Supply the last snapshot per plugin with its target, actual loaded version and source. No automatic installs or restarts.",
    "提供每款插件的目标版本、最新加载版本和来源。仅生成后续操作单，不执行安装和重启。"
  ],
  "modules": [],
  "allowEmpty": true
}
