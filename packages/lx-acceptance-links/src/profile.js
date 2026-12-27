// Generated from tooling/panels.json
export default {
  "id": "lx-acceptance-links",
  "identity": "LXAcceptanceLinks",
  "version": "0.4.0",
  "command": "lxaccept",
  "title": [
    "Acceptance traceability",
    "验收用例追溯包"
  ],
  "heading": [
    "Acceptance traceability help",
    "验收用例追溯包用法"
  ],
  "action": [
    "Trace coverage",
    "核对覆盖"
  ],
  "verb": "trace",
  "hint": [
    "Requirements | cases",
    "需求 | 用例"
  ],
  "intro": [
    "Trace each requirement to test evidence and isolate missing, failed or skipped coverage.",
    "提供需求到测试的追溯技能，配套检查验收表的孤立需求、无主用例与缺失结果。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#315672",
  "path": "M3 4h8v6H3zm10 10h8v6h-8zM7 10v7h6M14 6l2 2 5-5",
  "detail": [
    "Use an id column in the first table. Use id, requirement and status in the second. Status is pass, fail or skip.",
    "首表含 id 列，次表含 id、requirement 和 status 列。状态使用 pass、fail、skip。"
  ],
  "limits": [
    "Two CSV or TSV files of up to 1 MiB each. Repeated identifiers require review before counting coverage.",
    "两份 CSV 或 TSV，各限 1 MiB。重复编号需先复核，不能合并计为覆盖。"
  ],
  "example": "requirements.csv | cases.csv",
  "files": true,
  "tool": "lx_acceptance_links",
  "skill": true,
  "requires": [
    "skills"
  ],
  "shared": [
    "limits",
    "tabular",
    "practice"
  ],
  "guide": [
    [
      "For requirement R1, add a case such as T1,R1,pass. Every uniquely linked case must pass before a requirement is counted as covered.",
      "In the DSH skill chooser, select lx-acceptance-links to request the companion workflow. This optional action can send context to your configured model. The local check works independently."
    ],
    [
      "需求 R1 的用例可写作 T1,R1,pass。只有唯一关联的用例全部通过，才能计入覆盖。",
      "在 DSH 技能选择器中选择 lx-acceptance-links 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。"
    ]
  ]
}
