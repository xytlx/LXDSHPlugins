# LXReportParcelGate · Report delivery / 定时报告交付

Check scheduled messages, completed turns and local files before publishing a whole report set. Use verified backups and review each result. This independent tool is provided as is, without warranty.

核对定时投递、回合状态和本地文件后整套交付报告。 本工具按现状提供，不作保证，操作前请备份并核对结果。

In /lxcommitreport, choose a dedicated local staging directory containing rule.json and delivery.json. Your trusted scheduled job writes the files first and the manifest last. Only the most recent 100 deliveries in the local scheduler history are eligible. The first file must be UTF-8 Markdown or text with the scheduled UTC date, followed by up to 31 attachments, each up to 32 MiB and at most 64 MiB in total.

```json
{"id":"schedule-id","files":["report.md","sources.csv"]}
```
```json
{"id":"schedule-id","messageId":"message-id","targetSessionId":"session-id","scheduledAt":"2026-12-28T00:00:00.000Z","deliveredAt":"2026-12-28T00:00:01.000Z","files":[{"name":"report.md","sha256":"…"},{"name":"sources.csv","sha256":"…"}]}
```

Copy the identifiers and timestamps from the actual receipt and use lowercase SHA-256. Set LX_REPORT_HOME before starting DSH to retry every minute while running. Only completed LX- folders with matching receipts count. After interruption retry with the same files. Remove abandoned .lx-pending- folders only after stopping DSH and checking their contents. This validates delivery and integrity, not factual accuracy. No email is sent.

输入 /lxcommitreport，选本机独立目录。按示例准备 rule.json 和 delivery.json，使用真实调度回执、UTC 时间和文件摘要，先写报告和附件，最后写清单。第一份正文含调度 UTC 日期。设置 LX_REPORT_HOME 可每分钟自动重试。只读取完整交付的 LX- 目录，异常后保留原文件重试。停机核对后可自行清理暂存目录。不会替你发送邮件或核实内容真伪。

For manual use you may omit delivery.json to confirm the newest receipt and snapshot current hashes. Files must have been written since delivery. For automation always supply both files. 手动操作可只准备 rule.json，核对最新回执并计算当前文件摘要。所有文件都须在投递后写入。自动模式必须提供完整清单。
