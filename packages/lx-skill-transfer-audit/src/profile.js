// Generated from tooling/panels.json
export default {
  "id": "lx-skill-transfer-audit",
  "identity": "LXSkillTransferAudit",
  "version": "0.4.0",
  "command": "lxskillmove",
  "title": [
    "Skill migration review",
    "技能迁移复核包"
  ],
  "heading": [
    "Skill migration review help",
    "技能迁移复核包用法"
  ],
  "action": [
    "Compare skills",
    "比较技能"
  ],
  "verb": "compare",
  "hint": [
    "Old entry | new entry",
    "旧入口 | 新入口"
  ],
  "intro": [
    "Review a skill migration for changed invocation controls, removed sections and resource links.",
    "提供逐项迁移复核技能，配套比较两份 SKILL.md 的触发设置、章节和本地资源引用变化。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#5a4683",
  "path": "M3 4h7v11H3zM14 9h7v11h-7zM6 18v2h5m6-14V4h-4",
  "detail": [
    "Supply two SKILL.md files. Use the companion skill to turn the comparison into a manual acceptance checklist.",
    "提供两份 SKILL.md。可用随附技能把差异整理为人工验收清单。"
  ],
  "limits": [
    "Up to 1 MiB each. Simple YAML scalar headers and inline links. Linked resources are never opened.",
    "每份限 1 MiB，检查简单 YAML 标量头和内联资源链接。不打开链接目标。"
  ],
  "example": "old/SKILL.md | new/SKILL.md",
  "files": true,
  "tool": "lx_skill_transfer_audit",
  "skill": true,
  "requires": [
    "skills"
  ],
  "shared": [
    "limits",
    "md-lines",
    "markup",
    "practice"
  ],
  "guide": [
    [
      "Check the policy before moving a local skill. A link change does not establish that a resource exists or may be redistributed.",
      "In the DSH skill chooser, select lx-skill-transfer-audit to request the companion workflow. This optional action can send context to your configured model. The local check works independently."
    ],
    [
      "迁移本地技能前核对调用权限。链接变化无法证明资源实际存在或允许再分发。",
      "在 DSH 技能选择器中选择 lx-skill-transfer-audit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。"
    ]
  ]
}
