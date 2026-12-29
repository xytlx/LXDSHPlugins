// Generated from tooling/panels.json
export default {
  "id": "lx-transcript-rescue",
  "identity": "LXTranscriptRescue",
  "title": [
    "Conversation rescue",
    "损坏会话正文抢救"
  ],
  "intro": [
    "Recover visible user and assistant text from a damaged JSONL copy. Keep line markers and gaps.",
    "从损坏的 JSONL 副本分段抢救用户与助手正文，保留原始行号和损坏位置。"
  ],
  "detail": [
    "Choose a UTF-8 log copy. Reasoning, attachments and tool data are excluded. For Zstandard see the offline reader in the guide.",
    "选择 UTF-8 日志副本，跳过推理、附件和工具内容。Zstandard 见指南中的离线读取器。"
  ],
  "command": "lxrescue",
  "n": 110,
  "heading": [
    "Conversation rescue help",
    "损坏会话正文抢救用法"
  ],
  "path": "M5 3h10l4 4v5M5 3v18h7M9 8h4m-4 4h2m6 2v7m-3-3 3 3 3-3",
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
  "sample": "{\"type\": \"session\", \"version\": 4}\n{\"type\": \"user/message\", \"seq\": 0, \"data\": {\"role\": \"user\", \"content\": [{\"type\": \"text\", \"text\": \"List the three revised stations.\"}]}}\n{\"seq\":1,\"data\":\n{\"type\": \"assistant/message\", \"seq\": 2, \"data\": {\"role\": \"assistant\", \"content\": [{\"type\": \"text\", \"text\": \"South · East · Ridge\"}]}}\n{\"type\": \"user/message\", \"seq\": 2, \"data\": {\"role\": \"user\", \"content\": [{\"type\": \"text\", \"text\": \"Keep the original IDs.\"}]}}",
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
    "Choose a UTF-8 log copy. Reasoning, attachments and tool data are excluded. For Zstandard see the offline reader in the guide.",
    "选择 UTF-8 日志副本，跳过推理、附件和工具内容。Zstandard 见指南中的离线读取器。"
  ],
  "modules": [
    "lines",
    "read-log"
  ],
  "allowEmpty": true
}
