// Generated from tooling/panels.json
export default {
  "id": "lx-call-pair-audit",
  "identity": "LXCallPairAudit",
  "version": "0.4.0",
  "command": "lxcallpairs",
  "title": [
    "Tool call pairing",
    "工具调用配对诊断"
  ],
  "heading": [
    "Tool call pairing help",
    "工具调用配对诊断用法"
  ],
  "action": [
    "Check pairs",
    "核对配对"
  ],
  "verb": "scan",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "Locate missing, duplicate and out-of-order call receipts without showing their contents.",
    "配对当前会话内的调用与回执，指出空标识、重复、缺失和先后顺序异常，区分窗口边缘。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#7c4930",
  "path": "M4 5h7v6H4zm9 8h7v6h-7zM11 8h6v2m-4 6H7v-2",
  "detail": [
    "Match by call ID within each turn and check the step. Calls may return out of order.",
    "按轮次内的调用标识匹配并核对步骤。不同调用可以乱序返回。"
  ],
  "limits": [
    "Last 2,048 events. Edge entries may be outside the window or in progress.",
    "最近 2,048 个事件。边界记录可能位于窗口外或仍在进行。"
  ],
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "guide": [
    [
      "Start with completed turns. Return order can differ between calls. Compare event numbers without exposing IDs or arguments."
    ],
    [
      "优先核对结束的轮次。不同调用可乱序返回，按事件号核对，无需展示调用标识和参数。"
    ]
  ]
}
