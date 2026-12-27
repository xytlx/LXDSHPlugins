// Generated from tooling/panels.json
export default {
  "id": "lx-json-field-shifts",
  "identity": "LXJsonFieldShifts",
  "version": "0.4.0",
  "command": "lxfields",
  "title": [
    "Response shape changes",
    "接口字段变化对照"
  ],
  "heading": [
    "Response shape changes help",
    "接口字段变化对照用法"
  ],
  "action": [
    "Compare fields",
    "比较字段"
  ],
  "verb": "compare",
  "hint": [
    "Old JSON | new JSON",
    "旧 JSON | 新 JSON"
  ],
  "intro": [
    "Compare nested field presence, nulls and types without echoing data values.",
    "对照两份 JSON 记录的嵌套字段类型、可选性和空值，列出变化位置，不显示原始值。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#50577d",
  "path": "M3 6h7v5H3zm11 7h7v5h-7zM4 16h6m-3-3v6m8-11h5",
  "detail": [
    "Use two arrays of objects, two JSON Lines files or one object per file. Array elements share one path.",
    "每份输入可用对象数组、每行一个对象的 JSONL 或单一对象。同一数组的各项合并观察。"
  ],
  "limits": [
    "Up to 2 MiB per file and 20,000 records. Presence is counted once per top-level record.",
    "每个文件最多 2 MiB、2 万条记录。出现次数按顶层记录去重。"
  ],
  "example": "before.json | after.json",
  "files": true,
  "tool": "lx_json_field_shifts",
  "shared": [
    "limits"
  ],
  "guide": [
    [
      "Paths use / for fields, /* for array items, ~0 for ~, ~1 for / and ~2 for a literal *. Counts refer to records that include the field."
    ],
    [
      "路径以 / 分字段，/* 代表数组元素，~0、~1、~2 依次代表原名里的 ~、/、*。计数按含此字段的记录数。"
    ]
  ]
}
