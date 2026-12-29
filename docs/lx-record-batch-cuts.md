# LXRecordBatchCuts · JSONL batch boundaries / JSONL 按字节分批

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-record-batch-cuts-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-record-batch-cuts/README.md) · [All plugins / 全部插件](../README.md)

## English

Find byte-exact batches in UTF-8 JSON Lines and isolate unusable records. Each range includes the original line endings. Resume from the exclusive end byte of the previous range.

Send `/lxbatches help` in a local session. Replace example inputs with your own.

```text
/lxbatches split records.jsonl | 65536
```

![Instructions in DSH Web](screenshots/lx-record-batch-cuts/help-en.png)

For [12,30), read 18 bytes from offset 12. Isolated ranges must be reviewed separately. Split long inputs into smaller complete-record pieces when the report is shortened.

A short JSON Lines sample includes Chinese text, an invalid row and a blank row. A small byte budget demonstrates the split points.

![JSONL batch boundaries in DSH Web](screenshots/lx-record-batch-cuts/en.png)

Up to 8 MiB and 50,000 lines. Offsets start at zero. No output files are written. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按 UTF-8 原始字节数给出完整记录的分批区间，单列空行、错误 JSON 和超限行。范围包含原始换行符。下批可从上批不包含的结束字节开始。

在本地会话输入 `/lxbatches help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxbatches split records.jsonl | 65536
```

![插件用法](screenshots/lx-record-batch-cuts/help-zh-CN.png)

例如 [12,30) 表示从第 12 字节偏移开始读取 18 字节。隔离区单独复核，若结果过多请按完整记录拆小输入。

样例包含中文、无效行和空行，用较小的分批字节数展示断点。

![JSONL 按字节分批实装效果](screenshots/lx-record-batch-cuts/zh-CN.png)

最多 8 MiB、5 万行。字节偏移从零开始，不写出文件。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
