export default {
  "id": "lx-profile-sieve-lab",
  "command": "lxtrial",
  "identity": "LXProfileSieveLab",
  "title": [
    "Upgrade trials",
    "插件升级试验"
  ],
  "actions": [
    [
      "open",
      "Open results…",
      "打开试验结果…"
    ],
    [
      "run",
      "Start approved trial",
      "运行已授权试验"
    ],
    [
      "refresh",
      "Refresh",
      "刷新"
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
    "ordered": [
      "Order matters",
      "顺序影响结果"
    ],
    "running": [
      "Testing in temporary profiles",
      "正在临时配置中测试"
    ],
    "ready": [
      "Plan authorized",
      "已授权试验方案"
    ],
    "setup": [
      "Select results or authorize a plan",
      "请打开结果或授权试验方案"
    ],
    "healthy": [
      "No regression observed",
      "未观察到回归"
    ],
    "inconclusive": [
      "Dependencies or environment need review",
      "请先核查环境和依赖"
    ],
    "unstable": [
      "Inconsistent results",
      "复现不稳定"
    ],
    "baseline": [
      "Baseline failed",
      "基线未通过"
    ],
    "budget": [
      "Trial limit reached",
      "已达试验次数上限"
    ],
    "repaired": [
      "Fix verified three times",
      "修正组合通过三次"
    ],
    "isolated": [
      "Conflict reproduced",
      "已复现组合冲突"
    ]
  }
}
