// Generated from tooling/panels.json
export default {
  "id": "lx-image-eviction",
  "identity": "LXImageEviction",
  "version": "0.2.0",
  "command": "lxoffload",
  "title": [
    "Offloaded image locator",
    "历史图片卸载定位"
  ],
  "heading": [
    "Offloaded image locator help",
    "历史图片卸载定位用法"
  ],
  "action": [
    "Trace images",
    "定位图片"
  ],
  "verb": "locate",
  "hint": [
    "No input",
    "无需参数"
  ],
  "intro": [
    "Trace recorded image offloads to the original event, turn and image index.",
    "关联图片卸载事件与原消息序号，按轮次和图片序号给出需复核的位置。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "",
  "noInput": true,
  "allowEmpty": true,
  "history": true,
  "tone": "#85435c",
  "path": "M20 10V4H4v16h8M5 17l6-6 4 4M8 8h1m9 5v8m-3-3 3 3 3-3",
  "detail": [
    "Read the one-based image number before deciding which image to attach again.",
    "按从 1 开始的图片序号核对，再决定是否需要重新附图。"
  ],
  "limits": [
    "Only the last 2,048 events in this session, excluding an inherited prefix. Checks up to 30,000 image references. An event outside the sample has an unknown turn. No image bytes are opened or restored. This is a history report, not a live check of provider access.",
    "限本会话最近 2,048 条事件，排除分支继承记录。核对最多 30,000 条图片引用。范围之外的事件标为回合未知。不打开或恢复图片字节，不能据历史记录断言服务商当前可见性。"
  ]
}
