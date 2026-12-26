// Generated from tooling/panels.json
export default {
  "id": "lx-skill-packing-list",
  "identity": "LXSkillPackingList",
  "command": "lxskill",
  "title": [
    "Skill package check",
    "技能包完整性检查"
  ],
  "heading": [
    "Skill package check help",
    "技能包完整性检查用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "Skill file, e.g. skills/review/SKILL.md",
    "技能文件，如 skills/review/SKILL.md"
  ],
  "intro": [
    "Check a SKILL.md file for missing metadata and local resources before installation.",
    "对指定 SKILL.md 检查常见头部错误、相对引用和缺失脚本。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "skill/SKILL.md",
  "files": true,
  "path": "M5 3h10l4 4v14H5zM15 3v5h4M8 12l2 2 5-5M8 18h7",
  "tone": "#4c4878",
  "detail": [
    "Select the skill in your local project. References are checked without executing scripts.",
    "指定项目中的 SKILL.md。只检查所引用的文件是否存在，不执行脚本。"
  ],
  "limits": [
    "Checks UTF-8 SKILL.md files up to 512 KiB, common name and description fields, and up to 80 literal local script or reference paths. Dynamic references and complete YAML semantics require separate review.",
    "适用于不超过 512 KiB 的 UTF-8 SKILL.md。检查常用名称和描述字段以及最多 80 个明确列出的脚本或资料路径。动态引用和完整 YAML 语义需要另行核对。"
  ],
  "tool": "lx_skill_check"
}
