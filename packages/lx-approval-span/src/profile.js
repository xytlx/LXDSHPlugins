// Generated from tooling/panels.json
export default {
  "id": "lx-approval-span",
  "identity": "LXApprovalSpan",
  "version": "0.2.0",
  "command": "lxwaits",
  "title": [
    "Approval wait time",
    "审批等待拆解"
  ],
  "heading": [
    "Approval wait time help",
    "审批等待拆解用法"
  ],
  "action": [
    "Measure waits",
    "分析等待"
  ],
  "verb": "inspect",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Measure total approval time without double-counting overlapping requests.",
    "按请求标识配对审批，计算去重等待时间、未配对项和按工具分布。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#34598c",
  "path": "M8 3h8M12 3v3m6 2 2-2M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M9 14l2 2 5-5",
  "detail": [
    "Compare elapsed time with the sum of individual waits and find unmatched events.",
    "对比去重等待和逐项累计时间，找出缺少配对的记录。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Uses the Host timestamps of matched requests and decisions. Clock changes, missing events and duplicate IDs can affect results. Tool totals may overlap. Does not read approval reasons or issue decisions.",
    "限本会话最近 2,048 条事件，排除分支继承记录。以配对请求与决定的宿主时间戳为准。时钟调整、缺记录及重复编号会影响统计。各工具的耗时可能重叠。不读取审批理由，不代替审批。"
  ]
}
