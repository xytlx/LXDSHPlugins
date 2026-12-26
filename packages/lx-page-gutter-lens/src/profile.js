// Generated from tooling/panels.json
export default {
  "id": "lx-page-gutter-lens",
  "identity": "LXPageGutterLens",
  "version": "0.2.0",
  "command": "lxpagesize",
  "title": [
    "Word page geometry",
    "Word 页面尺寸体检"
  ],
  "heading": [
    "Word page geometry help",
    "Word 页面尺寸体检用法"
  ],
  "action": [
    "Inspect pages",
    "检查页面"
  ],
  "verb": "inspect",
  "hint": [
    "DOCX file",
    "DOCX 文件"
  ],
  "intro": [
    "Check DOCX page geometry by section and find invalid paper sizes, margins and usable regions.",
    "按节核对 DOCX 显式纸张尺寸、方向和页边距，标出零尺寸、缺失设置及可用区域异常。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "handout.docx",
  "files": true,
  "tool": "lx_page_gutter_lens",
  "tone": "#165e60",
  "path": "M5 3h14v18H5zM8 3v18M11 7h5m-5 4h5m-5 4h3",
  "detail": [
    "Enter a Word document to compare explicit section settings in millimetres.",
    "输入 Word 文档，逐节核对明确设置的尺寸，单位为毫米。"
  ],
  "limits": [
    "Up to 500 sections. Uses standard twip values, margins and binding. Inherited values are reported as unknown. Rendering and printer limits are outside the check.",
    "最多 500 节。按标准缇值、页边距和装订线核算，继承设置标为未知。不模拟排版引擎或打印机边界。"
  ],
  "shared": [
    "office-zip",
    "office-xml",
    "office-parts"
  ],
  "guide": [
    [
      "Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. Review each flagged section in Page Setup. A change may be intentional."
    ],
    [
      "仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 请到页面设置中核实所标记的节，有些尺寸变化属于有意排版。"
    ]
  ]
}
