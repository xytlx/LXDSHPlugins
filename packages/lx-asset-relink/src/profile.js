// Generated from tooling/panels.json
export default {
  "id": "lx-asset-relink",
  "identity": "LXAssetRelink",
  "title": [
    "Attachment relinker",
    "丢失附件找回与重联"
  ],
  "intro": [
    "Find missing attachments in a backup by content digest and build a portable reading folder.",
    "用内容摘要在备份中找回缺失附件，导出独立阅读目录。"
  ],
  "detail": [
    "Provide refs with name and SHA-256, then choose a backup folder. Only a verified folder match includes real files in the ZIP.",
    "填入含 name 和 sha256 的 refs，再选备份文件夹。仅将实际选取且摘要相符的文件打入 ZIP。"
  ],
  "command": "lxrelink",
  "n": 109,
  "heading": [
    "Attachment relinker help",
    "丢失附件找回与重联用法"
  ],
  "path": "M7 14l8-8a3 3 0 0 1 4 4L9 20a5 5 0 0 1-7-7L13 2m-3 12 7-7",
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
    "refs": [
      {
        "name": "A.png",
        "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "name": "B.png",
        "sha256": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
      }
    ],
    "assets": [
      {
        "name": "recovered/sample.png",
        "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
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
    "Provide refs with name and SHA-256, then choose a backup folder. Only a verified folder match includes real files in the ZIP.",
    "填入含 name 和 sha256 的 refs，再选备份文件夹。仅将实际选取且摘要相符的文件打入 ZIP。"
  ],
  "modules": [],
  "allowEmpty": true
}
