export default {
  "id": "lx-session-reweave",
  "command": "lxreweave",
  "identity": "LXSessionReweave",
  "title": [
    "Session recovery",
    "会话副本恢复"
  ],
  "actions": [
    [
      "recover",
      "Select session copies…",
      "选择会话副本…"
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
    "ready": [
      "Ready",
      "就绪"
    ],
    "choose": [
      "Choose 2–12 copies",
      "请选择 2–12 份副本"
    ],
    "invalid": [
      "Invalid or unreadable log",
      "日志无效或不可读取"
    ],
    "validated": [
      "Verified events",
      "已验证事件数"
    ],
    "unverified": [
      "Verification failed. Do not import.",
      "未通过验证，请勿导入"
    ],
    "order": [
      "Inconsistent event order",
      "事件顺序异常"
    ],
    "changed": [
      "Log changed while reading",
      "读取时日志发生变化"
    ],
    "torn": [
      "Incomplete record or turn",
      "事件或回合不完整"
    ],
    "gap": [
      "Missing events or insufficient overlap",
      "事件缺失或重叠不足"
    ],
    "header": [
      "Unsupported header or fork",
      "缺少有效日志头或属于分叉会话"
    ],
    "size": [
      "Maximum 64 MiB and 200,000 events",
      "上限 64 MiB、20 万条事件"
    ],
    "conflict": [
      "Different events at the same position",
      "相同位置存在不同事件"
    ],
    "identity": [
      "Session headers differ",
      "会话身份不一致"
    ]
  }
}
