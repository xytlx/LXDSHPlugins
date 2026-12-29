// Generated from tooling/panels.json
export default {
  "id": "lx-skill-roster-triage",
  "identity": "LXSkillRosterTriage",
  "title": [
    "Skill roster triage",
    "技能清单故障隔离"
  ],
  "intro": [
    "Find bad providers and Unicode breaks in a skill registry before sending a request.",
    "在请求前检查技能清单提供者、重复标识与截断造成的 Unicode 断裂，附手动排障技能。"
  ],
  "detail": [
    "Use a sanitized registry and a known UTF-16 limit. Omit the limit if unknown. No skill scripts are run.",
    "输入脱敏注册清单。仅在已知时填写 UTF-16 截断阈值。不会执行技能脚本。"
  ],
  "command": "lxskilltriage",
  "n": 111,
  "heading": [
    "Skill roster triage help",
    "技能清单故障隔离用法"
  ],
  "path": "M4 5h9M4 11h6m-6 6h6M17 7l5 13H12zM17 12v3m0 2v.2",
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
    "limit": 12,
    "skills": [
      {
        "id": "outline",
        "provider": "lab",
        "description": "Draft plan"
      },
      {
        "id": "census",
        "provider": {},
        "description": "Analyze"
      },
      {
        "id": "field",
        "provider": "lab",
        "description": "abcdefghijk🟢 Text"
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
    "Use a sanitized registry and a known UTF-16 limit. Omit the limit if unknown. No skill scripts are run.",
    "输入脱敏注册清单。仅在已知时填写 UTF-16 截断阈值。不会执行技能脚本。"
  ],
  "modules": [],
  "allowEmpty": true
}
