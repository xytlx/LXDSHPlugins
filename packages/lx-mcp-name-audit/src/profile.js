// Generated from tooling/panels.json
export default {
  "id": "lx-mcp-name-audit",
  "identity": "LXMcpNameAudit",
  "command": "lxmcp",
  "title": [
    "MCP name check",
    "MCP 工具重名检查"
  ],
  "heading": [
    "MCP name check help",
    "MCP 工具重名检查用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "tools.json",
    "工具清单.json"
  ],
  "intro": [
    "Find duplicate MCP tool names across a names-only JSON inventory before connecting servers.",
    "在简化清单中推导名称并列出重复、歧义和不合法项。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "tools.json",
  "files": true,
  "path": "M3 5h6l6 14h6M3 19h6L15 5h6M18 2l3 3-3 3m0 8 3 3-3 3",
  "tone": "#514488",
  "detail": [
    "Use a names-only array such as [{\"server\":\"demo\",\"tools\":[\"read\"]}]. Do not use a real server config.",
    "输入仅含名称的 JSON 数组文件，如 [{\"server\":\"demo\",\"tools\":[\"read\"]}]。不要提供真实配置。"
  ],
  "limits": [
    "Up to 512 KiB, 200 server rows and 2,000 tool names. Only server and tools fields are accepted. Output uses 1-based server.tool positions. Simulates the DSH 0.3.0-rc.5 / 0.4.0-rc.1 naming convention, including a 12-digit hexadecimal suffix for lossy normalization. No secrets, discovery, calls or comparisons with live registrations. Server IDs require 1–32 ASCII letters, digits, underscores or hyphens.",
    "上限 512 KiB、200 行服务和 2000 个工具名。只接受 server 和 tools 两个字段。来源编号为从 1 开始的「服务序号.工具序号」。按 DSH 0.3.0-rc.5 / 0.4.0-rc.1 规则推导名称，需规范化时附加 12 位十六进制后缀。不需要凭据，不连接、调用或查询已有注册。服务名限 1 至 32 位英文字母、数字、下划线或连字符。"
  ],
  "tool": "lx_mcp_check"
}
