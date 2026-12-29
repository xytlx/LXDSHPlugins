// Generated from tooling/panels.json
export default {
  "id": "lx-retry-spend-trail",
  "identity": "LXRetrySpendTrail",
  "title": [
    "Background retry costs",
    "后台重复请求止损看板"
  ],
  "intro": [
    "Group repeated background failures and report measured token usage and coverage.",
    "按会话归并后台重复失败，标出首次异常和已记录的用量覆盖率。"
  ],
  "detail": [
    "Use ordered requests with unique IDs and sanitized input fingerprints. Tokens are observed usage, never a bill. Pause and check the affected job manually.",
    "按时间输入请求记录，使用唯一请求标识和脱敏输入指纹。用量不代表账单，请人工核对并暂停异常任务。"
  ],
  "command": "lxretrywatch",
  "n": 120,
  "heading": [
    "Background retry costs help",
    "后台重复请求止损看板用法"
  ],
  "path": "M3 20h18M5 16v-3m5 3V7m5 9V4m5 12v-6M3 8l5-5",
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
    "events": [
      {
        "id": "0",
        "at": "09:00",
        "kind": "compact",
        "session": "lab",
        "input": "v3",
        "error": "limit",
        "tokens": 800
      },
      {
        "id": "1",
        "at": "09:01",
        "kind": "compact",
        "session": "lab",
        "input": "v3",
        "error": "limit",
        "tokens": null
      },
      {
        "id": "2",
        "at": "09:02",
        "kind": "compact",
        "session": "lab",
        "input": "v3",
        "error": "limit",
        "tokens": 800
      },
      {
        "id": "3",
        "at": "09:03",
        "kind": "summary",
        "session": "lab",
        "input": "v3",
        "error": "limit",
        "tokens": 800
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
    "Use ordered requests with unique IDs and sanitized input fingerprints. Tokens are observed usage, never a bill. Pause and check the affected job manually.",
    "按时间输入请求记录，使用唯一请求标识和脱敏输入指纹。用量不代表账单，请人工核对并暂停异常任务。"
  ],
  "modules": [],
  "allowEmpty": true
}
