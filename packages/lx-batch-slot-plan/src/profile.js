// Generated from tooling/panels.json
export default {
  "id": "lx-batch-slot-plan",
  "identity": "LXBatchSlotPlan",
  "version": "0.4.0",
  "command": "lxslots",
  "title": [
    "Parallel batch planner",
    "并行批次排程"
  ],
  "heading": [
    "Parallel batch planner help",
    "并行批次排程用法"
  ],
  "action": [
    "Plan lanes",
    "编排通道"
  ],
  "verb": "plan",
  "hint": [
    "Jobs | lane count",
    "任务表 | 通道数"
  ],
  "intro": [
    "Plan parallel work while keeping jobs with a shared resource apart.",
    "根据清单中的时长和互斥资源安排并发批次，列出各通道顺序、峰值与估计完成时间。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#176375",
  "path": "M3 5h8v4H3zm10 0h8v4h-8zM3 14h12v4H3zm14 0h4v4h-4z",
  "detail": [
    "Use id, minutes and resource columns. Leave resource empty for independent jobs. Earlier rows take priority on ties.",
    "使用 id、minutes、resource 三列。互不依赖的任务将资源留空。同等条件按原行优先。"
  ],
  "limits": [
    "CSV or TSV up to 512 KiB and 500 jobs, 1–32 lanes. Greedy estimate with no dependency graph or execution.",
    "CSV 或 TSV 上限 512 KiB、500 项，1 至 32 个通道。按贪心策略估算，不处理依赖图，不执行。"
  ],
  "example": "jobs.tsv | 3",
  "files": true,
  "tool": "lx_batch_slot_plan",
  "shared": [
    "limits",
    "tabular"
  ],
  "guide": [
    [
      "Use id,minutes,resource. Each positive duration is in minutes. For example render,20,gpu and verify,5,gpu cannot overlap."
    ],
    [
      "表头使用 id,minutes,resource，时长用正整数分钟。例如 render,20,gpu 和 verify,5,gpu 不可重叠。"
    ]
  ]
}
