// Generated from tooling/panels.json
export default {
  "id": "lx-dependency-delta-check",
  "identity": "LXDependencyDeltaCheck",
  "version": "0.4.0",
  "command": "lxmanifest",
  "title": [
    "Manifest review",
    "依赖与脚本变更审阅"
  ],
  "heading": [
    "Manifest review help",
    "依赖与脚本变更审阅用法"
  ],
  "action": [
    "Review manifest",
    "比较清单"
  ],
  "verb": "compare",
  "hint": [
    "Old package.json | new package.json",
    "旧 package.json | 新 package.json"
  ],
  "intro": [
    "Inspect changed dependency groups, sources and lifecycle scripts without printing commands or URLs.",
    "对照两版 package.json，分辨依赖增删、分组迁移、来源类型和脚本变动，隐藏命令与地址。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "tone": "#775120",
  "path": "M12 3l9 5v9l-9 4-9-4V8zM3 8l9 5 9-5m-9 5v8M8 6l9 5",
  "detail": [
    "Compare the declared manifests in base and proposed order. Look into source changes before installing packages.",
    "按基准版、拟合入版的顺序输入依赖清单。安装前核对来源变化。"
  ],
  "limits": [
    "Up to 1 MiB each. Direct declarations only. Does not resolve versions, execute scripts or inspect the lockfile.",
    "每份最多 1 MiB，仅查直接声明。不解析实际安装版本，不执行脚本，不读取锁文件。"
  ],
  "example": "base/package.json | next/package.json",
  "files": true,
  "tool": "lx_dependency_delta_check",
  "shared": [
    "limits"
  ],
  "guide": [
    [
      "Compare the same package on each side. Open the originals to inspect exact scripts and source addresses. The report deliberately omits them."
    ],
    [
      "对比同一项目的两个版本。精确脚本和来源地址需打开原件核对，报告会隐藏这些内容。"
    ]
  ]
}
