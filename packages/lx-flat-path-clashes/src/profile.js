// Generated from tooling/panels.json
export default {
  "id": "lx-flat-path-clashes",
  "identity": "LXFlatPathClashes",
  "version": "0.4.0",
  "command": "lxflatten",
  "title": [
    "Flattened name conflicts",
    "文件汇总重名预演"
  ],
  "heading": [
    "Flattened name conflicts help",
    "文件汇总重名预演用法"
  ],
  "action": [
    "Plan names",
    "预演名称"
  ],
  "verb": "plan",
  "hint": [
    "Path list",
    "路径清单"
  ],
  "intro": [
    "Plan a flat folder without overwriting duplicate, reserved or equivalent names.",
    "根据路径清单模拟平铺复制，标出大小写、Unicode 和设备名冲突，生成无覆盖候选名。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#5a4683",
  "path": "M3 6h7l2 3h9v10H3zM7 13h9m-3-2 3 2-3 3",
  "detail": [
    "Save one source path per line. Include names already in the destination first. Copy the mapping for review.",
    "每行一个源路径。已有目标文件名放在最前面，可复制映射复核。"
  ],
  "limits": [
    "Up to 200 nonblank paths. Conservative NFC and case folding for Windows. No file copies or disk checks.",
    "最多 200 条非空记录，按 NFC 与大小写保守检查 Windows 文件名。不复制文件，不探测磁盘。"
  ],
  "example": "paths.txt",
  "files": true,
  "tool": "lx_flat_path_clashes",
  "copyData": true,
  "shared": [
    "limits"
  ],
  "guide": [
    [
      "Copy data gives two plain-text columns in source order. Include existing names in the list first. Check long destination paths separately."
    ],
    [
      "复制数据可获得按输入顺序排列的两列纯文本。把目标目录已有名称列在前面，目标完整路径长度需单独检查。"
    ]
  ]
}
