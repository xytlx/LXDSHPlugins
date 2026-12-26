// Generated from tooling/panels.json
export default {
  "id": "lx-bundle-envelope",
  "identity": "LXBundleEnvelope",
  "version": "0.2.0",
  "command": "lxarchive",
  "title": [
    "Plugin archive inspection",
    "插件归档预检"
  ],
  "heading": [
    "Plugin archive inspection help",
    "插件归档预检用法"
  ],
  "action": [
    "Inspect archive",
    "检查归档"
  ],
  "verb": "inspect",
  "hint": [
    "Project-relative .tgz file",
    "项目内 .tgz 路径"
  ],
  "intro": [
    "Inspect a local plugin archive for missing DSH entries and declared build or install scripts.",
    "不解包到磁盘，核对本地 tgz 的清单、补丁、客户端入口及构建脚本声明。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "extension.tgz",
  "files": true,
  "tool": "lx_bundle_envelope",
  "tone": "#82432b",
  "path": "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l9 5m-2 6 2 2 3-4",
  "detail": [
    "Use a local copy. The check inspects headers and package.json without extracting files to disk.",
    "请使用项目内副本。只查归档头和 package.json，不把被检包解压到磁盘。"
  ],
  "limits": [
    "For standard npm USTAR archives up to 8 MiB compressed and 24 MiB expanded. Up to 2,400 entries and a 256 KiB manifest. Rejects links, special headers, unsafe or duplicate paths. Checks simple exports and the declared patch only. It cannot assess dependency behavior, the patch contents, signatures or compatibility.",
    "支持标准 npm USTAR 包，压缩后最多 8 MiB，展开最多 24 MiB、2,400 项，清单最大 256 KiB。拒绝链接、特殊头、越界及重复路径。核对常用导出与声明补丁，不检查依赖行为、补丁语义、签名或兼容性。"
  ]
}
