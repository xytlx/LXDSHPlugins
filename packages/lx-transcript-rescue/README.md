# LXTranscriptRescue · Conversation rescue / 损坏会话正文抢救

[Download / 下载 lx-transcript-rescue-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-transcript-rescue-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Recover visible user and assistant text from a damaged JSONL copy. Keep line markers and gaps.
Choose a UTF-8 log copy. Reasoning, attachments and tool data are excluded. For Zstandard see the offline reader in the guide.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxrescue help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

With Node.js 24 in the extracted package run node src/read-log.js COPY.jsonl.zstd. Output goes to stdout. An incomplete frame, failed decoding or a stream over 128 MiB yields no compressed recovery. Records over 8 MiB are marked unreadable.

First use is English. Select English or 简体中文, or use /lxrescue zh-CN or /lxrescue en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

从损坏的 JSONL 副本分段抢救用户与助手正文，保留原始行号和损坏位置。选择 UTF-8 日志副本，跳过推理、附件和工具内容。Zstandard 见指南中的离线读取器。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxrescue help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

解包后用 Node.js 24 运行 node src/read-log.js COPY.jsonl.zstd --zh-CN，结果写入标准输出。解压失败、帧残缺或超出 128 MiB 不输出压缩内容，超过 8 MiB 的行标为损坏。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```text
{"type": "session", "version": 4}
{"type": "user/message", "seq": 0, "data": {"role": "user", "content": [{"type": "text", "text": "List the three revised stations."}]}}
{"seq":1,"data":
{"type": "assistant/message", "seq": 2, "data": {"role": "assistant", "content": [{"type": "text", "text": "South · East · Ridge"}]}}
{"type": "user/message", "seq": 2, "data": {"role": "user", "content": [{"type": "text", "text": "Keep the original IDs."}]}}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
