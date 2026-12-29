// Generated from tooling/panels.json
export default {
  "id": "lx-locale-stitch",
  "identity": "LXLocaleStitch",
  "version": "0.2.0",
  "command": "lxlocales",
  "title": [
    "Translation key parity",
    "双语资源缺项核对"
  ],
  "heading": [
    "Translation key parity help",
    "双语资源缺项核对用法"
  ],
  "action": [
    "Compare locales",
    "核对语言包"
  ],
  "verb": "compare",
  "hint": [
    "Reference JSON | translation JSON",
    "基准 JSON | 译文 JSON"
  ],
  "intro": [
    "Check two JSON translations for missing keys, type mismatches, blank strings and changed placeholders.",
    "对照两个 JSON 语言包，定位缺键、值类型、空串及占位符数量差异。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "en.json | zh-CN.json",
  "files": true,
  "tool": "lx_locale_stitch",
  "tone": "#206248",
  "path": "M3 5h8M7 3v2m2 1c-1 6-3 8-6 9m2-7 5 6M12 20l4-12 5 12m-8-4h7",
  "detail": [
    "Enter the reference first. Paths use JSON Pointer escaping and array indices start at zero.",
    "先填基准文件。路径使用 JSON Pointer 转义，数组下标从零起。"
  ],
  "limits": [
    "Up to 2 MiB per UTF-8 file, 60,000 entries and 64 levels. Checks simple braces, double braces and common printf formats. Repeated JSON keys resolve to the last value. Does not judge wording or full ICU syntax.",
    "UTF-8 文件各限 2 MiB，共限 6 万项、64 层。核对简单花括号、双花括号与常用 printf 格式。重复键按末值处理。不评价译文质量，不完整解析 ICU。"
  ],
  "guide": [
    [
      "A `~1` in a path represents `/` and `~0` represents `~`. Names such as `{user}` can move, while `%s %d` keeps the argument order."
    ],
    [
      "路径中 `~1` 表示 `/`，`~0` 表示 `~`。`{user}` 这类命名参数可以换序，`%s %d` 按实参顺序核对。"
    ]
  ]
}
