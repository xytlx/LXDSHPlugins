// Generated from tooling/panels.json
export default {
  "id": "lx-link-caliper",
  "identity": "LXLinkCaliper",
  "command": "lxlinks",
  "title": [
    "Delivery link check",
    "交付链接体检"
  ],
  "heading": [
    "Delivery link check help",
    "交付链接体检用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "Markdown file, e.g. notes/handout.md",
    "Markdown 路径，如 说明/交付.md"
  ],
  "intro": [
    "Check local Markdown links and line numbers before sharing your work.",
    "检查 Markdown 里的相对路径、盘符、缺件、编码空格和行号。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "report.md",
  "files": true,
  "path": "M8 15l8-8m-5-1 2-2a4.3 4.3 0 0 1 6 6l-2 2m-4 5-2 2a4.3 4.3 0 0 1-6-6l2-2m8 1 2 2 4-4",
  "tone": "#155d5a",
  "detail": [
    "Use a project-relative Markdown file. Web links and code examples are skipped.",
    "输入项目内 Markdown 文件路径。跳过网络链接和代码示例。"
  ],
  "limits": [
    "Up to 1 MiB of UTF-8 Markdown and 80 inline local links. Line references use #L12 or #L12-L20 and read targets up to 2 MiB. Unreadable, unsafe and oversized targets require review. This is a focused scanner for common inline links, not a complete Markdown parser. It does not open links or verify how another application navigates them.",
    "最多检查 1 MiB 的 UTF-8 Markdown 和 80 个行内本地链接。行号格式为 #L12 或 #L12-L20，目标文件上限 2 MiB。不可读、不安全和超限目标需复核。面向常用行内链接，不覆盖所有 Markdown 语法。不会打开链接，也不验证其他应用的实际跳转。"
  ],
  "tool": "lx_links_check"
}
