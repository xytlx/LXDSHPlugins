// Generated from tooling/panels.json
export default {
  "id": "lx-compact-yield",
  "identity": "LXCompactYield",
  "version": "0.2.0",
  "command": "lxcompacts",
  "title": [
    "Compaction results",
    "上下文压缩复盘"
  ],
  "heading": [
    "Compaction results help",
    "上下文压缩复盘用法"
  ],
  "action": [
    "Review compactions",
    "复盘压缩"
  ],
  "verb": "audit",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Review completed, failed and unfinished compactions and compare their exact coverage.",
    "配对压缩起止、摘要和报错，核对反复覆盖区间、耗时和估算的覆盖量。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#225383",
  "path": "M3 4h18M3 20h18M7 8l5 4 5-4M7 16l5-4 5 4",
  "detail": [
    "Repeated coverage is counted by event number, even if the displayed range is not contiguous.",
    "按事件编号核对重复覆盖，即使范围不连续也能区分。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Checks up to 150,000 recorded coverage entries. A repeated event can be expected. Covered token estimates do not measure money, output length or net space saved. Does not run compaction.",
    "限本会话最近 2,048 条事件，排除分支继承记录。最多检查 150,000 条覆盖记录。重复覆盖可能正常。覆盖 token 的估计值不能代替费用、输出长度或净节省量。不会触发压缩。"
  ]
}
