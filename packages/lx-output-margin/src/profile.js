// Generated from tooling/panels.json
export default {
  "id": "lx-output-margin",
  "identity": "LXOutputMargin",
  "version": "0.2.0",
  "command": "lxroom",
  "title": [
    "Output headroom",
    "回复长度余量"
  ],
  "heading": [
    "Output headroom help",
    "回复长度余量用法"
  ],
  "action": [
    "Estimate",
    "估算余量"
  ],
  "verb": "plan",
  "hint": [
    "Target | window | cap",
    "目标 | 窗口 | 上限"
  ],
  "intro": [
    "Estimate whether a planned reply fits the remaining context and an output cap.",
    "按当前估计占用、上下文窗口、模型上限和目标长度计算回复余量与所需腾空量。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "4096 | 32000 | 8192",
  "tone": "#0c6081",
  "path": "M4 5v14M20 5v14M5 12h14M9 8l-4 4 4 4m6-8 4 4-4 4",
  "detail": [
    "Enter a token target. Optionally add the window and output cap separated by |.",
    "输入目标 token 数。可在后面用 | 分隔，补充窗口大小和单次输出上限。"
  ],
  "limits": [
    "Enter 1–999,999,999 for each value. Manual values take priority. Otherwise uses the last matching route metadata and request cap. The DSH meter is an estimate. Later tools, reasoning and adapter defaults may reduce the space available. No route changes.",
    "每项取 1 至 999,999,999。优先使用手填值，缺项时参考与当前路由一致的最近记录。DSH 计量为估算，后续工具、推理和适配器默认设置都可能影响可用空间。不改变路由。"
  ]
}
