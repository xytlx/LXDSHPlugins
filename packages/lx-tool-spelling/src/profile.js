// Generated from tooling/panels.json
export default {
  "id": "lx-tool-spelling",
  "identity": "LXToolSpelling",
  "version": "0.2.0",
  "command": "lxspell",
  "title": [
    "Tool spelling suggestions",
    "工具名纠错建议"
  ],
  "heading": [
    "Tool spelling suggestions help",
    "工具名纠错建议用法"
  ],
  "action": [
    "Find suggestions",
    "查拼写"
  ],
  "verb": "suggest",
  "hint": [
    "Tool name, e.g. raed",
    "工具名，如 raed"
  ],
  "intro": [
    "Suggest close spellings for a tool name using only the current direct tool list.",
    "与当前会话可见工具做近似拼写匹配，展示替代名称与编辑距离，不执行调用。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "raed",
  "tone": "#65428b",
  "path": "M3 16l11-11 5 5L8 21H3v-5ZM14 5l2-2a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3l-2 2M13 18l3 3 5-6",
  "detail": [
    "Enter just the name. A distance of zero also covers differences in case or separators.",
    "仅输入工具名。距离 0 也可能表示只有大小写或分隔符差异。"
  ],
  "limits": [
    "Ranks up to six names from at most 5,000 direct entries. Adjacent swaps count as one edit. Results are spelling hints, not a permission or availability test for indirect SDK calls. Up to 128 characters. No calls are made.",
    "从最多 5,000 个直接入口中列出前 6 项。相邻字母换位计一次编辑。只提供拼写线索，不核对间接 SDK 调用的权限。工具名最多 128 个字符，不发起调用。"
  ],
  "requires": [
    "tools"
  ],
  "shared": [
    "spelling"
  ]
}
