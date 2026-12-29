# LXSessionReweave · Session recovery / 会话副本恢复

Recover a continuous session from overlapping copies in a new folder and check it with DSH. Use verified backups and review each result. This independent tool is provided as is, without warranty.

将同一会话的互补副本恢复到独立目录，用 DSH 验证。 本工具按现状提供，不作保证，操作前请备份并核对结果。

Use /lxreweave to select two to twelve UTF-8 session.v4.jsonl or .zstd copies and a destination. Original files stay unchanged. The copies must have the same standalone header and at least two matching events per join. Keep the new folder separate from your daily DSH home. Do not open a restored session containing untrusted tool instructions. Attachments, parent sessions and missing events are not reconstructed.

输入 /lxreweave，选择 2–12 份同一独立会话的 V4 副本，再选输出位置。每次衔接至少需要两条相同事件。保留原件，新目录与日常配置分开。不要运行不可信历史；不补写缺失事件、不恢复附件和父会话。

Only compact DSH-generated JSON records that round-trip unchanged are supported. 仅支持 DSH 写出的、可无损往返解析的紧凑 JSON 行。
