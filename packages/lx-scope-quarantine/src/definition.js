export default {
  "id": "lx-scope-quarantine",
  "command": "lxguard",
  "identity": "LXScopeQuarantine",
  "title": [
    "Cleanup protection",
    "清理误删防护"
  ],
  "actions": [
    [
      "scan",
      "Check command",
      "检查命令"
    ],
    [
      "hold",
      "Quarantine…",
      "移入隔离区…"
    ],
    [
      "restore",
      "Restore…",
      "还原文件…"
    ]
  ],
  "fields": [
    [
      "value",
      "PowerShell command",
      "PowerShell 命令"
    ]
  ],
  "inject": [
    "commands",
    "tools"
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
    "active": [
      "Protection on",
      "防护已开启"
    ],
    "blocked": [
      "Blocked",
      "已拦截"
    ],
    "clear": [
      "No matching cleanup rule",
      "未匹配清理规则"
    ],
    "remove": [
      "File removal",
      "删除文件"
    ],
    "dynamic": [
      "Dynamic execution",
      "动态执行"
    ],
    "home": [
      "User home variable",
      "用户主目录变量"
    ],
    "syntax": [
      "Invalid syntax",
      "语法错误"
    ],
    "invalid": [
      "Cannot verify command",
      "无法核实命令"
    ]
  }
}
