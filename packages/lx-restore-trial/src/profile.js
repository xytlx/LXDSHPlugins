// Generated from tooling/panels.json
export default {
  "id": "lx-restore-trial",
  "identity": "LXRestoreTrial",
  "title": [
    "Backup restore trial",
    "升级前备份还原演练"
  ],
  "intro": [
    "Compare two folders through a temporary restore and check every file by SHA-256.",
    "把备份试还原到浏览器临时区，逐文件核对相对路径及 SHA-256。"
  ],
  "detail": [
    "Choose original then backup folders. Confirm their locations independently. JSON compares manifests only. Plain files, no archives.",
    "依次选择原件、备份文件夹。请自行确认位置独立。JSON 只比较清单，文件夹须已解包。"
  ],
  "command": "lxrestoretest",
  "n": 104,
  "heading": [
    "Backup restore trial help",
    "升级前备份还原演练用法"
  ],
  "path": "M4 12a8 8 0 1 1 3 6M4 5v7h7m-1 2 3 3 5-6",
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
    "original": {
      "survey.csv": "d12c",
      "draft.md": "770b",
      "map.png": "119d"
    },
    "backup": {
      "survey.csv": "d12c",
      "map.png": "33de"
    },
    "independent": true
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
    "Choose original then backup folders. Confirm their locations independently. JSON compares manifests only. Plain files, no archives.",
    "依次选择原件、备份文件夹。请自行确认位置独立。JSON 只比较清单，文件夹须已解包。"
  ],
  "modules": [
    "restore"
  ],
  "allowEmpty": true
}
