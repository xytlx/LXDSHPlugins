// Generated from tooling/panels.json
export default {
  "id": "lx-root-nest-lens",
  "identity": "LXRootNestLens",
  "version": "0.2.0",
  "command": "lxfolders",
  "title": [
    "Workspace folder preview",
    "多根工作区导入预览"
  ],
  "heading": [
    "Workspace folder preview help",
    "多根工作区导入预览用法"
  ],
  "action": [
    "Preview roots",
    "预览目录"
  ],
  "verb": "preview",
  "hint": [
    "A .code-workspace file",
    "工作区文件路径"
  ],
  "intro": [
    "Preview duplicate, nested, variable and remote roots in a local VS Code workspace file.",
    "读取 .code-workspace，解析相对目录和路径风格，区分重复、嵌套、未展开变量与远程项。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "research.code-workspace",
  "files": true,
  "tool": "lx_root_nest_lens",
  "tone": "#475634",
  "path": "M3 8V4h7l3 3h8v8M3 8h8v6H3zM7 14v5h6m0-3h8v6h-8z",
  "detail": [
    "Enter a .code-workspace file. The report points to rows in the folders list.",
    "输入 .code-workspace 路径。报告中的编号对应 folders 中的顺序。"
  ],
  "limits": [
    "Up to 512 KiB and 500 folders in UTF-8 JSON with comments and trailing commas. Drive paths ignore case. Relative paths, POSIX roots and Windows drives are separate groups. Compares names only. No disk existence, link resolution or variable expansion. No folders are opened.",
    "支持 512 KiB、500 个文件夹以内的 UTF-8 JSONC，允许注释和尾逗号。盘符路径忽略大小写，相对、POSIX 和盘符路径分组核对。不检查存在性、链接或变量实际值，不打开目标目录。"
  ]
}
