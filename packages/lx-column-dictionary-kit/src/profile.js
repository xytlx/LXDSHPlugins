// Generated from tooling/panels.json
export default {
  "id": "lx-column-dictionary-kit",
  "identity": "LXColumnDictionaryKit",
  "version": "0.4.0",
  "command": "lxcolumns",
  "title": [
    "Column dictionary kit",
    "数据字典编制包"
  ],
  "heading": [
    "Column dictionary kit help",
    "数据字典编制包用法"
  ],
  "action": [
    "Build or check",
    "编制或验证"
  ],
  "verb": "inspect",
  "hint": [
    "Table | optional dictionary",
    "数据表 | 可选字典"
  ],
  "intro": [
    "Generate a reusable column dictionary and find records that violate it.",
    "提供数据交接技能，按列归纳空值、类型和前导零，生成可复用的字段规范并定位后续批次的例外行。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#174f75",
  "path": "M4 4h7v16H4zm9 0h7v16h-7zM7 8h1m8 0h1m-1 4h1",
  "detail": [
    "Copy data to a UTF-8 dictionary.json file. Add | dictionary.json after the next table to validate its columns and values.",
    "将「复制数据」的结果保存为 UTF-8 dictionary.json。下次在表名后追加 | dictionary.json 验证结构与字段值。"
  ],
  "limits": [
    "CSV or TSV up to 2 MiB, 100 columns. Inferred types require review. Leading zeroes are retained as identifiers.",
    "CSV 或 TSV 限 2 MiB、100 列。推断类型需复核，前导零视为标识特征。"
  ],
  "example": "sample.csv",
  "files": true,
  "tool": "lx_column_dictionary_kit",
  "skill": true,
  "requires": [
    "skills"
  ],
  "copyData": true,
  "shared": [
    "limits",
    "tabular",
    "practice"
  ],
  "guide": [
    [
      "The JSON fields are name, kind, nullable and optional identifier width. Allowed kinds are text, boolean, integer, number and identifier. Only empty fields count as null.",
      "In the DSH skill chooser, select lx-column-dictionary-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently."
    ],
    [
      "JSON 字段为 name、kind、nullable 以及可选的标识宽度 width。类型使用 text、boolean、integer、number、identifier，仅空字段算空值。",
      "在 DSH 技能选择器中选择 lx-column-dictionary-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。"
    ]
  ]
}
