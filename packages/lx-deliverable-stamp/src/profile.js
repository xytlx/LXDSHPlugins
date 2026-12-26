// Generated from tooling/panels.json
export default {
  "id": "lx-deliverable-stamp",
  "identity": "LXDeliverableStamp",
  "command": "lxreceipt",
  "title": [
    "File change receipt",
    "交付文件变化核验"
  ],
  "heading": [
    "File change receipt help",
    "交付文件变化核验用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "report.md | chart.png",
    "报告.md | 图表.png"
  ],
  "intro": [
    "Compare selected deliverables against a file receipt saved only for this session.",
    "为明确指定的一批文件建立会话内内容摘要，复查缺件和变动。"
  ],
  "retain": [
    "Only the language preference persists. Full SHA-256 hashes and paths stay in memory for the current session. Clear the receipt when done. A displayed or logged report may remain in DSH.",
    "仅持久保存语言偏好。完整 SHA-256 与文件路径仅在本会话内存中保留，用毕可清除。DSH 中已展示或记录的报告可能保留。"
  ],
  "example": "report.md | plot.png",
  "files": true,
  "path": "M5 3h14v18l-3-2-4 2-4-2-3 2zM8 7h8m-8 4h4m-3 4 2 2 5-5",
  "tone": "#735034",
  "detail": [
    "Check a list separated by |, then save it. Check the same list again to compare.",
    "用 | 分隔文件。先检查并保存本次清单，交付时再检查同一组文件。"
  ],
  "extra": [
    [
      "save",
      "Save checked files",
      "保存本次清单"
    ],
    [
      "clear",
      "Clear receipt",
      "清除清单"
    ]
  ],
  "localOps": [
    "save",
    "clear"
  ],
  "limits": [
    "Up to 12 files, 8 MiB each and 48 MiB combined. Save replaces the baseline with the last complete manual check. Compare only the files explicitly listed. A file omitted from the list is unchecked. Missing files, denied access and size limits all require review. Agent calls can check explicitly named files but cannot inspect or change a manual receipt. Hashes detect differences without establishing authenticity.",
    "最多 12 份，每份 8 MiB，总量 48 MiB。保存会用最近一次完整的手动检查覆盖基线。只复查明确列出的路径，未列出的旧文件标为未检查。文件缺失、权限不足、超限均需复核。助手调用只核验指定文件，不能查看或改动手动清单。摘要只判断是否变化，不证明文件来源。"
  ],
  "tool": "lx_receipt_check"
}
