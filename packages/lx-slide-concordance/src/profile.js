// Generated from tooling/panels.json
export default {
  "id": "lx-slide-concordance",
  "identity": "LXSlideConcordance",
  "command": "lxslides",
  "title": [
    "Slide layout comparison",
    "幻灯片版式差异核查"
  ],
  "heading": [
    "Slide layout comparison help",
    "幻灯片版式差异核查用法"
  ],
  "action": [
    "Compare",
    "对照"
  ],
  "verb": "check",
  "hint": [
    "reference.pptx | draft.pptx",
    "基准.pptx | 草稿.pptx"
  ],
  "intro": [
    "Compare explicit shape positions, sizes and text styles between two PowerPoint files.",
    "对照两份演示文稿的可读版式属性，按页和形状报告变化。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "reference.pptx | draft.pptx",
  "files": true,
  "path": "M3 4h18v13H3zM7 8h5v5H7zM15 8h3m-3 4h3M12 17v4m-4 0h8",
  "tone": "#884636",
  "detail": [
    "Enter two .pptx paths separated by |. Compare slides by display order and shapes by ID.",
    "用 | 分隔两份 .pptx。按演示顺序对齐页码，按形状 ID 核对变化。"
  ],
  "limits": [
    "Up to 20 MiB, 2,500 ZIP entries, 120 slides and 24 MiB of selected XML per file. Local ZIP parts only. Compares explicit transforms, font sizes, faces and color references in conventional OOXML slides. Recreated IDs can appear as additions or removals. No rendering, text comparison, theme resolution, animations, external links or embedded object execution. Unsupported packages fail closed.",
    "每份上限 20 MiB、2500 个 ZIP 条目、120 页和 24 MiB 选定 XML。只读包内指定部件。比较常规 OOXML 页中的显式位置、尺寸、字号、字体和颜色引用。重建形状 ID 可能显示为新增或移除。不渲染、不比较正文、不展开主题、不处理动画或访问外部链接、不执行嵌入对象。不支持的格式会拒绝检查。"
  ],
  "modules": [
    "parts",
    "markup"
  ],
  "tool": "lx_slides_check"
}
