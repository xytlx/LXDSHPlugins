// Generated from tooling/panels.json
export default {
  "id": "lx-image-request-size",
  "identity": "LXImageRequestSize",
  "command": "lximages",
  "title": [
    "Image request budget",
    "图片请求体积预算"
  ],
  "heading": [
    "Image request budget help",
    "图片请求体积预算用法"
  ],
  "action": [
    "Estimate",
    "估算"
  ],
  "verb": "check",
  "hint": [
    "1 MiB | plot.png | chart.jpg",
    "1 MiB | 图表.png | 照片.jpg"
  ],
  "intro": [
    "Estimate the Base64 payload of local images before attaching them.",
    "对选中的本地图片识别格式和尺寸，计算逐图 Base64 净载荷和合计。"
  ],
  "retain": [
    "Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.",
    "仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。"
  ],
  "example": "1 MiB | plot.png | chart.jpg",
  "files": true,
  "path": "M3 4h18v14H3zM4 15l5-5 4 4 3-3 4 4M16 7h1m-9 14h8m-4-2v2",
  "tone": "#194f6b",
  "detail": [
    "Enter up to 12 images separated by |. An optional limit comes first. Default 4 MiB.",
    "用 | 分隔最多 12 张图。可将预算放在首项，默认 4 MiB。"
  ],
  "limits": [
    "Reads up to 64 KiB of each PNG, GIF, JPEG or WebP header. Headers cannot establish image integrity. Base64 size is calculated independently for each file. Excludes JSON, URLs, other fields and server processing. Set a positive whole number of B, KiB or MiB.",
    "读取每个 PNG、GIF、JPEG 或 WebP 文件前 64 KiB 的格式与尺寸，不保证图片完整。按每张图单独计算 Base64，未计入 JSON、网址、其他字段和服务端处理。预算支持正整数 B、KiB 或 MiB。"
  ],
  "tool": "lx_images_check"
}
