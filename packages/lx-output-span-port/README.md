# LXOutputSpanPort · Remote result reader / 跨主机长输出续读

Capture one approved remote text result in memory and resume it in the same session. Use verified backups and review each result. This independent tool is provided as is, without warranty.

明确授权后在内存保留一次远程文本结果，在同一会话分段取回。 本工具按现状提供，不作保证，操作前请备份并核对结果。

Use /lxspanport in a trusted session. Enter the exact host ID and bound tool name, arm capture, then run that tool once. Grant this only for text you may send to the model. The plugin replaces one accepted plain-text result with an ID. Use the panel or lx_read_span with id and a UTF-8 byte offset or a literal query. Pass next for the following page. Clear removes the in-memory copy, not existing chat history.

One result per live session, up to 128 MiB for ten minutes, with a 192 MiB process limit. Authorization lasts five minutes. Only text that reaches the host in full is available. Upstream truncation, files, rich media and results changed or rejected by policy may be unavailable. This tool does not open remote paths, re-execute a command or reconnect to SSH.

输入 /lxspanport，填写受信任的远程主机 ID 和工具名并授权一次，只处理可供模型读取的文本。成功后在原会话翻页或检索，模型可用 lx_read_span 和返回的 next 字节位置续读。授权五分钟，每个活动会话保留一份结果十分钟，单份最多 128 MiB。清除只影响内存副本。无法补回上游已截断的数据，不读取远程路径、不重跑命令、不负责 SSH 重连。
