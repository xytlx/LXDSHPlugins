// Generated from tooling/panels.json
export default {
  "id": "lx-skill-cue-shelf",
  "identity": "LXSkillCueShelf",
  "version": "0.2.0",
  "command": "lxfindskill",
  "title": [
    "Skill finder by task",
    "按用途找技能"
  ],
  "heading": [
    "Skill finder by task help",
    "按用途找技能用法"
  ],
  "action": [
    "Find skills",
    "找技能"
  ],
  "verb": "find",
  "hint": [
    "Task words | user or model",
    "任务词 | user 或 model"
  ],
  "intro": [
    "Find registered skills by task words and separate user and model entry points.",
    "匹配技能名称、说明与适用情形，支持按模型或用户入口过滤。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "table",
  "tone": "#225383",
  "path": "M4 4v15h5M7 5v9m4-9v6m4-6v4M20 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1 3 3 3",
  "detail": [
    "Search by name or purpose. Add | user or | model to filter who can invoke it.",
    "输入名称或用途。加上 | user 或 | model 可按调用入口筛选。"
  ],
  "limits": [
    "Up to 5,000 visible local summaries. All terms must match a name or the first 2,048 characters of a description or use case. At most six words and 128 characters. Single-edit spelling hints are limited to names. No body is opened by this plugin.",
    "最多 5,000 条本地可见摘要。各词都需匹配名称、说明或适用情形。说明和适用情形各截取前 2,048 字符。查询最多 6 词、128 字符。近似拼写只查名称。本插件不读取技能正文。"
  ],
  "requires": [
    "skills",
    "workingDirectory"
  ],
  "shared": [
    "skill-catalog",
    "spelling"
  ]
}
