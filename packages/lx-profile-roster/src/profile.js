// Generated from tooling/panels.json
export default {
  "id": "lx-profile-roster",
  "identity": "LXProfileRoster",
  "version": "0.2.0",
  "command": "lxprofile",
  "title": [
    "Profile selection audit",
    "配置启用清单核对"
  ],
  "heading": [
    "Profile selection audit help",
    "配置启用清单核对用法"
  ],
  "action": [
    "Compare profiles",
    "核对清单"
  ],
  "verb": "compare",
  "hint": [
    "Previous.json | Current.json",
    "旧清单.json | 新清单.json"
  ],
  "intro": [
    "Compare plugin selections, duplicate entries and relative order in sanitized profile copies.",
    "离线读取脱敏 profile 清单副本，核对启用项和依赖、重复选择及两版顺序变化。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "profile-before.json | profile-now.json",
  "files": true,
  "tool": "lx_profile_roster",
  "tone": "#34598c",
  "path": "M4 4h7v16H4zM14 4h6v6h-6zM14 14h6v6h-6zM6 8h3m-3 4h3m-3 4h2",
  "detail": [
    "Enter one or two package.json copies from a profile. Separate two paths with |.",
    "输入一份或两份已脱敏的配置清单路径。两份路径用 | 分隔。"
  ],
  "limits": [
    "At most 1 MiB of UTF-8 JSON per file, 3,000 selections and 5,000 dependency names. Compare relative order of common names. A missing dependency can be normal for built-in bundles. This does not inspect the live DSH configuration.",
    "每份 UTF-8 JSON 最多 1 MiB、3,000 个选择和 5,000 个依赖名。按共同项比较相对顺序。内置包未列依赖也可能正常。本插件不读取运行中的 DSH 配置。"
  ],
  "guide": [
    [
      "Keep only package names and the selected order. Remove real sources and secrets. Example file.",
      "",
      "```json",
      "{\"dependencies\":{\"lx-sample\":\"*\"},\"dsh\":{\"profile\":{\"bundles\":[\"lx-sample\"]}}}",
      "```"
    ],
    [
      "只保留包名和选择顺序。把实际依赖来源替换为 `*` 并移除其他内容。上方示例可以直接另存为 `profile-before.json`，复制一份再改变顺序做比较。"
    ]
  ]
}
