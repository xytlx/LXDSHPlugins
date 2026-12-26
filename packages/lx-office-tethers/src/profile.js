// Generated from tooling/panels.json
export default {
  "id": "lx-office-tethers",
  "identity": "LXOfficeTethers",
  "version": "0.2.0",
  "command": "lxooxml",
  "title": [
    "Office link dependencies",
    "办公文件外链与缺件"
  ],
  "heading": [
    "Office link dependencies help",
    "办公文件外链与缺件用法"
  ],
  "action": [
    "Inspect links",
    "检查关系"
  ],
  "verb": "inspect",
  "hint": [
    "DOCX, XLSX or PPTX",
    "DOCX、XLSX 或 PPTX"
  ],
  "intro": [
    "Separate missing Office parts, linked media and ordinary hyperlinks without opening any external target.",
    "检查 DOCX、PPTX、XLSX 内部关系，区分缺失部件、外链媒体及普通超链接。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "report.docx",
  "files": true,
  "tool": "lx_office_tethers",
  "tone": "#176154",
  "path": "M4 3h10l5 5v3M4 3v18h8M14 3v5h5M9 13h6m-2-2 2 2-2 2M16 16h5v5h-5z",
  "detail": [
    "Enter an Office file. Each finding points to the source part and relationship ID.",
    "输入办公文件。按部件名和关系编号定位问题。"
  ],
  "limits": [
    "Up to 60,000 relationships. Validates relationship targets against the ZIP inventory. External links are counted by type, without resolving URLs or displaying target strings.",
    "最多 6 万条关系。按归档清单核对内部目标。外链按类型统计，不访问网址，也不输出目标字符串。"
  ],
  "shared": [
    "office-zip",
    "office-xml",
    "office-parts"
  ],
  "guide": [
    [
      "Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. A missing image and an external link have different remedies. Restore the missing part from a known copy, or embed external media before moving the file."
    ],
    [
      "仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 缺件请从可靠副本恢复。若文档需要随处打开，可先用编辑器将外链媒体嵌入副本。"
    ]
  ]
}
