// Generated from tooling/panels.json
export default {
  "id": "lx-root-clearance",
  "identity": "LXRootClearance",
  "command": "lxroots",
  "title": [
    "Install folder check",
    "安装目录重叠预警"
  ],
  "heading": [
    "Install folder check help",
    "安装目录重叠预警用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "Optional absolute install folder",
    "安装目录绝对路径，可留空自动判断"
  ],
  "intro": [
    "Check whether the project or DSH data folder sits inside an installation directory.",
    "检查工作区和数据目录与安装目录的层级关系。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "\"D:/Apps/Harness\"",
  "path": "M3 6h7l2 2h9v12H3zM12 10v4m0 3v.1",
  "tone": "#7a4b26",
  "requires": [
    "workingDirectory"
  ],
  "paths": true,
  "allowEmpty": true,
  "detail": [
    "Leave blank for the desktop Host or enter an absolute install folder. No files are moved.",
    "桌面宿主可留空，或输入完整安装目录。仅核对位置，不移动文件。"
  ],
  "limits": [
    "Compares normalized path components. Desktop executable location is a suggestion. Explicit DSH_HOME is checked when available. Junctions, filesystem aliases and updater behavior cannot be determined from paths alone.",
    "按规范化的路径层级核对。桌面程序位置仅为推断。可用时核对显式 DSH_HOME。路径比较无法识别所有联接、别名和实际更新行为。"
  ]
}
