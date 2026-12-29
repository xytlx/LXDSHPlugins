// Generated from tooling/panels.json
export default {
  "id": "lx-run-recovery",
  "identity": "LXRunRecovery",
  "title": [
    "Missed run recovery",
    "定时任务失败补跑单"
  ],
  "intro": [
    "Prepare follow-up drafts for confirmed pre-execution failures without repeating completed tasks.",
    "按单次触发对账，为确认未执行的失败任务生成补跑草稿，剔除已补跑项。"
  ],
  "detail": [
    "Use a stable task ID, occurrence time and explicit side-effect flag. Only failed-before with sideEffect false qualifies. Nothing is sent.",
    "提供稳定任务标识、触发时间与副作用标志。只有 failed-before 且 sideEffect 为 false 才列为可补跑。不会发送。"
  ],
  "command": "lxrecoverrun",
  "n": 114,
  "heading": [
    "Missed run recovery help",
    "定时任务失败补跑单用法"
  ],
  "path": "M3 5h18v15H3zM3 9h18M8 3v4m8-4v4M9 12l6 3-6 3z",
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
    "events": [
      {
        "id": "report",
        "at": "2026-11-10",
        "status": "ok",
        "sideEffect": false
      },
      {
        "id": "report",
        "at": "2026-11-11",
        "status": "failed-before",
        "sideEffect": false
      },
      {
        "id": "mail",
        "at": "2026-11-11",
        "status": "timeout",
        "sideEffect": true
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
    "Use a stable task ID, occurrence time and explicit side-effect flag. Only failed-before with sideEffect false qualifies. Nothing is sent.",
    "提供稳定任务标识、触发时间与副作用标志。只有 failed-before 且 sideEffect 为 false 才列为可补跑。不会发送。"
  ],
  "modules": [],
  "allowEmpty": true
}
