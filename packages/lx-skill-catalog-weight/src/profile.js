// Generated from tooling/panels.json
export default {
  "id": "lx-skill-catalog-weight",
  "identity": "LXSkillCatalogWeight",
  "version": "0.4.0",
  "command": "lxskillsize",
  "title": [
    "Skill catalog sizing",
    "技能目录负担分析包"
  ],
  "heading": [
    "Skill catalog sizing help",
    "技能目录负担分析包用法"
  ],
  "action": [
    "Measure catalog",
    "测量目录"
  ],
  "verb": "scan",
  "hint": [
    "",
    ""
  ],
  "intro": [
    "Measure UTF-8 description bytes by skill provider and invocation visibility.",
    "提供目录精简技能，配套统计当前可见技能名和描述的字节量，按提供方给出占比和大项。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#176375",
  "path": "M4 4v16h17M8 16v-5h3v5zm6 0V6h3v10z",
  "detail": [
    "Use a local session with skills enabled. Check the biggest descriptions before revising your own catalog.",
    "在启用技能的本地会话中使用。修改自有目录前，先核对描述占用较大的条目。"
  ],
  "limits": [
    "Up to 5,000 listed skills. Measures descriptions, not model tokens or actual prompt usage. No skill bodies are loaded.",
    "最多 5,000 条，以描述字节数为准，无法代表模型词元或实际提示用量。不加载技能正文。"
  ],
  "noInput": true,
  "allowEmpty": true,
  "skill": true,
  "requires": [
    "skills",
    "workingDirectory"
  ],
  "shared": [
    "practice",
    "skill-catalog"
  ],
  "guide": [
    [
      "A description only counts toward model visibility if the provider marks it model-invocable. The top descriptions can guide manual cleanup.",
      "In the DSH skill chooser, select lx-skill-catalog-weight to request the companion workflow. This optional action can send context to your configured model. The local check works independently."
    ],
    [
      "仅在提供方标为模型可调用时，描述才纳入模型可见量。可从较长描述入手人工精简。",
      "在 DSH 技能选择器中选择 lx-skill-catalog-weight 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。"
    ]
  ]
}
