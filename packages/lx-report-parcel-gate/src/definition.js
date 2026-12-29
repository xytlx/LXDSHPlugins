export default {
  "id": "lx-report-parcel-gate",
  "command": "lxcommitreport",
  "identity": "LXReportParcelGate",
  "title": [
    "Report delivery",
    "定时报告交付"
  ],
  "actions": [
    [
      "deliver",
      "Verify and publish",
      "核验并交付"
    ],
    [
      "current",
      "Latest complete set",
      "最新完整报告"
    ]
  ],
  "inject": [
    "commands"
  ],
  "states": {
    "failed": [
      "Action failed. Check input and permissions.",
      "操作失败，请核对输入与权限"
    ],
    "declined": [
      "Stopped. Check paths, locks or duplicate names.",
      "已停止，请核对路径、占用或重名"
    ],
    "unavailable": [
      "Unavailable in this environment",
      "当前环境不可用"
    ],
    "cancelled": [
      "Cancelled",
      "已取消"
    ],
    "done": [
      "Completed",
      "已完成"
    ],
    "manual": [
      "Manual delivery",
      "手动交付"
    ],
    "auto": [
      "Automatic delivery",
      "自动交付"
    ],
    "busy": [
      "Checking…",
      "核验中…"
    ],
    "missing": [
      "Check file names and required files",
      "请核对清单和必需文件"
    ],
    "unsafe": [
      "Choose a local folder without links",
      "请选择不含链接的本地目录"
    ],
    "conflict": [
      "This issue has different content",
      "本期已有不同内容"
    ],
    "latest": [
      "Latest complete set",
      "最新完整报告"
    ],
    "empty": [
      "No complete reports",
      "尚无完整报告"
    ],
    "invalid": [
      "Check the manifest and file types",
      "请检查清单和文件类型"
    ],
    "published": [
      "Report published",
      "报告已交付"
    ],
    "stale": [
      "Check the date and report text",
      "请核对期次及正文"
    ],
    "changed": [
      "File changed. Check the digest.",
      "文件已变化，请核对摘要"
    ],
    "unconfirmed": [
      "No matching completed run",
      "未找到对应的已完成任务"
    ],
    "duplicate": [
      "Already delivered",
      "本期已交付"
    ]
  }
}
