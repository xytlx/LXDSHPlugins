// Generated from tooling/panels.json
export default {
  "id": "lx-repro-case-kit",
  "identity": "LXReproCaseKit",
  "version": "0.4.0",
  "command": "lxrepro",
  "title": [
    "Reproduction brief kit",
    "问题复现材料包"
  ],
  "heading": [
    "Reproduction brief kit help",
    "问题复现材料包用法"
  ],
  "action": [
    "Group trials",
    "归组试验"
  ],
  "verb": "compare",
  "hint": [
    "Trial table",
    "试验记录表"
  ],
  "intro": [
    "Separate intermittent results from one-factor differences in reproduction trials.",
    "提供故障复现技能，按环境条件比较多次测试，定位相同条件下结果不一的记录与仅改变单项的对照组。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#7b3c58",
  "path": "M5 4h14M8 4v7l-4 8h16l-4-8V4M7 14h10m-6-5h2",
  "detail": [
    "Use a result column with pass or fail and one column per condition. Repeat matched conditions. Do not include a unique run ID.",
    "用 result 列记录 pass 或 fail，每个条件单独一列。相同条件多次记录，不要加入唯一试验编号。"
  ],
  "limits": [
    "CSV or TSV up to 512 KiB, 400 trials and 12 conditions. Observed differences cannot establish a cause.",
    "CSV 或 TSV 限 512 KiB、400 次试验和 12 个条件。观察到的差异不能确立因果。"
  ],
  "example": "runs.tsv",
  "files": true,
  "tool": "lx_repro_case_kit",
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
      "Example header and rows in CSV order — version,os,result then v1,win,pass and v2,win,fail. The first record is the header.",
      "In the DSH skill chooser, select lx-repro-case-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently."
    ],
    [
      "CSV 示例的表头为 version,os,result，接下来两行可填 v1,win,pass 和 v2,win,fail。表头记为第 1 条。",
      "在 DSH 技能选择器中选择 lx-repro-case-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。"
    ]
  ]
}
