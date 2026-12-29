# LXSessionSeams · Session log check / 会话日志连续性检查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-session-seams-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-session-seams/README.md) · [All plugins / 全部插件](../README.md)

## English

Check a copy of an uncompressed DSH session log for broken lines, sequence gaps and a partial tail. Use an offline UTF-8 .jsonl copy, never the live log. No event text is printed.

Send `/lxlog help` in a local session. Replace example inputs with your own.

```text
/lxlog check copy.jsonl
```

![Instructions in DSH Web](screenshots/lx-session-seams/help-en.png)

This log copy has a sequence gap on line 3 and a partial final record on line 4.

![Session log check in DSH Web](screenshots/lx-session-seams/en.png)

Up to 8 MiB or 100,000 physical lines. Checks the common DSH format 4 header, event envelope, dense sequence numbers from zero and final LF. Does not validate event payloads, recovery semantics, migrations or compressed logs. A clean result does not guarantee the log can be restored. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查用户指定的未压缩 JSONL 副本，给出坏行、序号和结构提示。使用离线 UTF-8 的 .jsonl 副本，请勿使用运行中的日志。不显示消息正文。

在本地会话输入 `/lxlog help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxlog check copy.jsonl
```

![插件用法](screenshots/lx-session-seams/help-zh-CN.png)

日志副本第 3 行跳号，第 4 行记录不完整。

![会话日志连续性检查实装效果](screenshots/lx-session-seams/zh-CN.png)

上限 8 MiB 或 10 万个物理行。核对 DSH 格式 4 的常用头字段、事件外层结构、从 0 连续的序号和行末 LF。不检验事件正文、恢复语义、格式迁移和压缩日志。未发现异常不保证可恢复。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
