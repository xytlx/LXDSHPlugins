// Generated from tooling/panels.json
export default {
  "id": "lx-handoff-excerpt-pack",
  "identity": "LXHandoffExcerptPack",
  "title": [
    "Offline handoff",
    "超限长任务离线续作包"
  ],
  "intro": [
    "Assemble selected requirements, files and pending actions into byte-limited handoff notes.",
    "把选定的要求、文件和待办编成可直接粘贴到新会话的限长交接包。"
  ],
  "detail": [
    "Use a JSON checklist or an excerpt with one item per line. Keep source labels. Review every part before sharing.",
    "导入 JSON 清单或每行一项的摘录，保留来源标识。分享前逐段检查。"
  ],
  "command": "lxhandoffkit",
  "n": 113,
  "heading": [
    "Offline handoff help",
    "超限长任务离线续作包用法"
  ],
  "path": "M3 4h11v9H3zM9 16v4h12V9h-4m-6 1 7 6m0-4v4h-4",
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
    "budget": 1024,
    "items": [
      {
        "kind": "must",
        "text": "Preserve station IDs",
        "source": "L16"
      },
      {
        "kind": "done",
        "text": "8 sites matched",
        "source": "report.md"
      },
      {
        "kind": "next",
        "text": "Check unmapped rows",
        "source": "L42"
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
    "Use a JSON checklist or an excerpt with one item per line. Keep source labels. Review every part before sharing.",
    "导入 JSON 清单或每行一项的摘录，保留来源标识。分享前逐段检查。"
  ],
  "modules": [],
  "allowEmpty": true
}
