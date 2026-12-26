// Generated from tooling/panels.json
export default {
  "id": "lx-host-bearing",
  "identity": "LXHostBearing",
  "command": "lxwhere",
  "title": [
    "Host and folder check",
    "执行主机与目录核对"
  ],
  "heading": [
    "Host and folder check help",
    "执行主机与目录核对用法"
  ],
  "action": [
    "Check",
    "检查"
  ],
  "verb": "check",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Check whether this session still points to the original project and identify the execution host.",
    "显示会话声明目录、有效工作目录和执行主机是否一致。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "requires": [
    "workingDirectory"
  ],
  "path": "M3 6h8l2 2h8v11H3zM3 10h18m-9 2v5m-2-2 2 2 2-2",
  "tone": "#24566b",
  "detail": [
    "Compare the recorded project with the active folder and execution target before running tools.",
    "运行工具前，先核对会话起始目录、当前工作区和实际执行目标。"
  ],
  "limits": [
    "Reads the DSH session and working directory service. Compares path spelling with normalized separators on Windows. Only final folder names are displayed. The comparison cannot prove that a remote path maps to a local one or that a directory exists. No networking, listing or command execution.",
    "读取会话与工作目录服务，Windows 路径统一分隔符后按文本比较。仅显示目录末级名称，不判断远端挂载映射或目录是否真实存在。不联网、不扫描、不执行命令。"
  ],
  "allowEmpty": true
}
