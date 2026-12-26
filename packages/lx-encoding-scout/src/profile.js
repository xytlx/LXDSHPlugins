// Generated from tooling/panels.json
export default {
  "id": "lx-encoding-scout",
  "identity": "LXEncodingScout",
  "command": "lxencoding",
  "title": [
    "Encoding and line endings",
    "文本编码与换行诊断"
  ],
  "heading": [
    "Encoding and line endings help",
    "文本编码与换行诊断用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "Text file, e.g. records.txt",
    "文本路径，如 记录.txt"
  ],
  "intro": [
    "Detect invalid byte sequences, mixed line endings and replacement characters before text import.",
    "识别 UTF-8、BOM、异常字节、混合换行和替换字符。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "measurements.txt",
  "files": true,
  "path": "M8 5 3 11l5 6m8-12 5 6-5 6M14 3 10 20m3 1h6",
  "tone": "#435780",
  "detail": [
    "Check a local file before choosing an encoding. Byte offsets start at zero.",
    "选择编码前先检查本地文件。字节位置从 0 起算。"
  ],
  "limits": [
    "Up to 4 MiB. Tests UTF-8 and BOM-marked UTF-16. A first invalid sequence is reported by starting byte offset. A UTF-32 BOM is identified without decoding. Valid bytes alone cannot prove the original encoding. No conversion or file writes.",
    "上限 4 MiB。严格检查 UTF-8 和有 BOM 的 UTF-16。无效序列标注首个异常序列起始字节。UTF-32 仅识别 BOM。字节有效不能证明原始编码，不转码、不覆盖文件。"
  ],
  "tool": "lx_encoding_check"
}
