// Generated from tooling/panels.json
export default {
  "id": "lx-record-batch-cuts",
  "identity": "LXRecordBatchCuts",
  "version": "0.4.0",
  "command": "lxbatches",
  "title": [
    "JSONL batch boundaries",
    "JSONL 按字节分批"
  ],
  "heading": [
    "JSONL batch boundaries help",
    "JSONL 按字节分批用法"
  ],
  "action": [
    "Plan batches",
    "计算分批"
  ],
  "verb": "split",
  "hint": [
    "JSONL | bytes per batch",
    "JSONL | 每批字节上限"
  ],
  "intro": [
    "Find byte-exact batches in UTF-8 JSON Lines and isolate unusable records.",
    "按 UTF-8 原始字节数给出完整记录的分批区间，单列空行、错误 JSON 和超限行。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#176375",
  "path": "M3 5h18v5H3zM3 14h8v5H3zm12 0h6v5h-6z",
  "detail": [
    "Each range includes the original line endings. Resume from the exclusive end byte of the previous range.",
    "范围包含原始换行符。下批可从上批不包含的结束字节开始。"
  ],
  "limits": [
    "Up to 8 MiB and 50,000 lines. Offsets start at zero. No output files are written.",
    "最多 8 MiB、5 万行。字节偏移从零开始，不写出文件。"
  ],
  "example": "records.jsonl | 65536",
  "files": true,
  "tool": "lx_record_batch_cuts",
  "shared": [
    "limits"
  ],
  "guide": [
    [
      "For [12,30), read 18 bytes from offset 12. Isolated ranges must be reviewed separately. Split long inputs into smaller complete-record pieces when the report is shortened."
    ],
    [
      "例如 [12,30) 表示从第 12 字节偏移开始读取 18 字节。隔离区单独复核，若结果过多请按完整记录拆小输入。"
    ]
  ]
}
