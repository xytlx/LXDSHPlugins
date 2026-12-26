# LXImageRequestSize · Image request budget / 图片请求体积预算

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-image-request-size-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-image-request-size/README.md) · [All plugins / 全部插件](../README.md)

## English

Estimate the Base64 payload of local images before attaching them. Enter up to 12 images separated by |. An optional limit comes first. Default 4 MiB.

Send `/lximages help` in a local session. Replace example inputs with your own.

```text
/lximages check 1 MiB | plot.png | chart.jpg
```

![Instructions in DSH Web](screenshots/lx-image-request-size/help-en.png)

The combined Base64 payload of two local images exceeds a custom 1 KiB budget.

![Image request budget in DSH Web](screenshots/lx-image-request-size/en.png)

Reads up to 64 KiB of each PNG, GIF, JPEG or WebP header. Headers cannot establish image integrity. Base64 size is calculated independently for each file. Excludes JSON, URLs, other fields and server processing. Set a positive whole number of B, KiB or MiB. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对选中的本地图片识别格式和尺寸，计算逐图 Base64 净载荷和合计。用 | 分隔最多 12 张图。可将预算放在首项，默认 4 MiB。

在本地会话输入 `/lximages help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lximages check 1 MiB | plot.png | chart.jpg
```

![插件用法](screenshots/lx-image-request-size/help-zh-CN.png)

两张本地图片转为 Base64 后，超出自定的 1 KiB 预算。

![图片请求体积预算实装效果](screenshots/lx-image-request-size/zh-CN.png)

读取每个 PNG、GIF、JPEG 或 WebP 文件前 64 KiB 的格式与尺寸，不保证图片完整。按每张图单独计算 Base64，未计入 JSON、网址、其他字段和服务端处理。预算支持正整数 B、KiB 或 MiB。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
