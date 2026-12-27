// Generated from tooling/panels.json
export default {
  "id": "lx-schema-type-check",
  "identity": "LXSchemaTypeCheck",
  "version": "0.4.0",
  "command": "lxschema",
  "title": [
    "Tool schema compatibility",
    "工具参数类型预检"
  ],
  "heading": [
    "Tool schema compatibility help",
    "工具参数类型预检用法"
  ],
  "action": [
    "Check schemas",
    "核对参数"
  ],
  "verb": "check",
  "hint": [
    "Tool list JSON",
    "工具清单 JSON"
  ],
  "intro": [
    "Find tool parameters that may lose type information in DSH PTC.",
    "检查本地 MCP 工具清单中容易触发 PTC 类型丢失的字段，给出工具名、JSON 指针和影响范围。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#174f75",
  "path": "M8 4H5v16h3m8-16h3v16h-3M9 9l3 3-3 3m4 0h2",
  "detail": [
    "Save an array of MCP tools or a tools/list response with name and inputSchema. Inspect the reported JSON pointers before connecting.",
    "保存含 name 和 inputSchema 的工具数组或 tools/list 响应。连接前按 JSON 指针核对风险字段。"
  ],
  "limits": [
    "Structural checks on up to 500 tools in 2 MiB. No calls to the server or full schema validation.",
    "仅对 2 MiB 内至多 500 个工具做结构预检。不连接服务，不做完整规范验证。"
  ],
  "example": "tools.json",
  "files": true,
  "tool": "lx_schema_type_check",
  "shared": [
    "limits"
  ],
  "guide": [
    [
      "Look for paths ending in a constraint such as /minimum. Check the original contract before narrowing a parameter type. A flag does not prove a server error."
    ],
    [
      "从 /minimum 等约束字段定位问题。调整参数类型前请核对原始契约，提示本身不能证明服务端出错。"
    ]
  ]
}
