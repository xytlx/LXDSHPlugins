// Generated from tooling/panels.json
export default {
  "id": "lx-review-coverage-map",
  "identity": "LXReviewCoverageMap",
  "version": "0.4.0",
  "command": "lxowners",
  "title": [
    "Review ownership map",
    "评审责任覆盖核对"
  ],
  "heading": [
    "Review ownership map help",
    "评审责任覆盖核对用法"
  ],
  "action": [
    "Check owners",
    "核对负责人"
  ],
  "verb": "match",
  "hint": [
    "CODEOWNERS | Git patch",
    "CODEOWNERS | Git 补丁"
  ],
  "intro": [
    "Map changed files to the last matching local ownership rule and flag uncertain cases.",
    "用本地 CODEOWNERS 的受支持规则映射本次差异，给出最后命中规则、未覆盖文件与需人工判断的模式。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#17685c",
  "path": "M8 4a3 3 0 1 1-.01 0M3 19v-2a5 5 0 0 1 10 0v2m1-10 2 2 5-6M16 17h5",
  "detail": [
    "Choose the active rule file yourself. Verify uncertain patterns and owner eligibility in the hosting service.",
    "自行选择当前有效的规则文件。需在托管平台复核不确定的模式和负责人资格。"
  ],
  "limits": [
    "Rules up to 256 KiB and patch up to 2 MiB. Limited wildcard syntax. No access checks or assignment.",
    "规则文件最多 256 KiB，补丁最多 2 MiB。支持部分通配语法，不查权限，不指派人员。"
  ],
  "example": "CODEOWNERS | review.diff",
  "files": true,
  "tool": "lx_review_coverage_map",
  "shared": [
    "limits",
    "git-names",
    "diff",
    "changes"
  ],
  "guide": [
    [
      "Supports simple paths, directory suffixes, *, ?, and standalone ** path segments. Negation, bracket classes and escaped patterns require manual review."
    ],
    [
      "支持普通路径、目录后缀、*、? 和独立的 ** 路径段。否定、方括号及转义模式需人工判断。"
    ]
  ]
}
