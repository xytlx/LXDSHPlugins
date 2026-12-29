export default {
  "id": "lx-output-span-port",
  "command": "lxspanport",
  "identity": "LXOutputSpanPort",
  "title": [
    "Remote result reader",
    "跨主机长输出续读"
  ],
  "actions": [
    [
      "arm",
      "Capture next result",
      "授权保留下一次结果"
    ],
    [
      "first",
      "First page",
      "首页"
    ],
    [
      "next",
      "Next page",
      "下页"
    ],
    [
      "find",
      "Find",
      "查找"
    ],
    [
      "clear",
      "Clear",
      "清除"
    ]
  ],
  "fields": [
    [
      "host",
      "Remote host ID",
      "远程主机 ID"
    ],
    [
      "tool",
      "Remote tool name",
      "远程工具名"
    ],
    [
      "query",
      "Find text",
      "查找原文"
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
      "Result unavailable",
      "结果不可用"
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
    "armed": [
      "Waiting for one result · 5 min",
      "等待一次结果 · 5 分钟"
    ],
    "empty": [
      "No result saved",
      "无已保存结果"
    ],
    "miss": [
      "No match",
      "未找到"
    ],
    "end": [
      "End of result",
      "已到末尾"
    ],
    "page": [
      "Result",
      "结果"
    ],
    "ready": [
      "Saved in memory",
      "已保存在内存"
    ],
    "invalid": [
      "Enter a host ID and a tool name",
      "请输入主机 ID 和工具名"
    ]
  }
}
