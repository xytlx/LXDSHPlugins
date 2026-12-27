// Generated from tooling/panels.json
export default {
  "id": "lx-suite-outcome-diff",
  "identity": "LXSuiteOutcomeDiff",
  "version": "0.4.0",
  "command": "lxtestdiff",
  "title": [
    "Test run comparison",
    "测试回归看板"
  ],
  "heading": [
    "Test run comparison help",
    "测试回归看板用法"
  ],
  "action": [
    "Compare tests",
    "比较结果"
  ],
  "verb": "compare",
  "hint": [
    "Previous XML | current XML",
    "上次 XML | 本次 XML"
  ],
  "intro": [
    "Compare JUnit outcomes by suite, class and case and review regressions before rerunning tests.",
    "对照两次 JUnit XML，区分新增失败、已恢复、持续失败、跳过及消失的用例，按套件和状态筛查。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#775120",
  "path": "M4 4h16v16H4zM7 9l2 2 3-4m2 2h3M7 14l3 3m0-3-3 3m7-2h3",
  "detail": [
    "Export one JUnit XML report per run. Use the status filter to separate new failures, recoveries, skips and missing cases.",
    "每次运行导出一份 JUnit XML。按状态筛选新增失败、恢复、跳过及消失的用例。"
  ],
  "limits": [
    "Each XML up to 2 MiB. Standard testcase elements only. Duplicate keys stay ambiguous. Failure details are hidden.",
    "每份 XML 限 2 MiB。仅处理常见 testcase 元素。重复键单列，隐藏失败正文。"
  ],
  "example": "before.xml | after.xml",
  "files": true,
  "tool": "lx_suite_outcome_diff",
  "dashboard": true,
  "shared": [
    "limits",
    "office-xml",
    "office-zip",
    "charts"
  ],
  "guide": [
    [
      "Expand a row to compare previous and current states. A disappearing case is not a pass. Duplicate identities are excluded from the transition count.",
      "Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text."
    ],
    [
      "展开条目对比前后状态。用例消失不等于通过。重复标识单列，不计入状态转换。",
      "点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。"
    ]
  ]
}
