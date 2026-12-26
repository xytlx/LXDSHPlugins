// Generated from tooling/panels.json
export default {
  "id": "lx-export-text-check",
  "identity": "LXExportTextCheck",
  "command": "lxfidelity",
  "title": [
    "Text fidelity check",
    "导出文本保真核对"
  ],
  "heading": [
    "Text fidelity check help",
    "导出文本保真核对用法"
  ],
  "action": [
    "Compare",
    "核对"
  ],
  "verb": "check",
  "hint": [
    "before.txt | after.txt",
    "原文.txt | 导出提取.txt"
  ],
  "intro": [
    "Compare original text with an extracted export and locate the first meaningful change.",
    "比较原文与从导出件提取的两份 UTF-8 文本，区分空白变化和实质差异。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "before.txt | after.txt",
  "files": true,
  "path": "M3 4h7v16H3zM14 4h7v16h-7zM5 8h3m8 0h3M5 12h3m8 2h3M10 16h4",
  "tone": "#6b4a89",
  "detail": [
    "Enter two UTF-8 text files separated by |, with the original on the left.",
    "用 | 分隔两个 UTF-8 文本，原文在左，导出件提取文本在右。"
  ],
  "limits": [
    "Up to 2 MiB per file. Reports byte-order-mark, line-ending, whitespace-only and content differences. Positions count Unicode code points from 1 after normalizing line breaks. For content comparisons the first differing non-whitespace code points are located separately. Whitespace changes may still matter. Extract the text first. Layout, images, PDFs and OCR are outside this check.",
    "每份最多 2 MiB。区分 BOM、换行、空白和内容变化。统一换行后按 Unicode 码点从 1 计数，内容差异分别定位两边首个不同的非空白字符。空白变化也可能影响含义。请先提取文本，不核验版面、图片、PDF 本体或 OCR 准确性。"
  ],
  "tool": "lx_fidelity_check"
}
