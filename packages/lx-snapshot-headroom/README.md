# LXSnapshotHeadroom · Snapshot capacity / 并发快照磁盘容量预演

[Download / 下载 lx-snapshot-headroom-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-snapshot-headroom-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Estimate safe concurrency from reserved disk space and a measured snapshot size.
Use GiB throughout. Enter current free space, reserve, measured size per session and requested count. Remeasure before each batch.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxspaceplan help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Use GiB throughout. Enter current free space, reserve, measured size per session and requested count. Remeasure before each batch.

First use is English. Select English or 简体中文, or use /lxspaceplan zh-CN or /lxspaceplan en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

根据实测单次快照和磁盘保留量，预演并发容量缺口及分批顺序。统一用 GiB 输入可用量、保留量、实测单会话增量和计划并发数。每批运行前须复测空间。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxspaceplan help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

统一用 GiB 输入可用量、保留量、实测单会话增量和计划并发数。每批运行前须复测空间。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "free": 20,
  "reserve": 4,
  "per": 6,
  "planned": 3
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
