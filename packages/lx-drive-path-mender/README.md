# LXDrivePathMender · Windows link repair / Windows 交付链接批量修复

[Download / 下载 lx-drive-path-mender-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-drive-path-mender-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Repair malformed Windows paths in Markdown links while preserving code samples.
Review changes to inline drive links. No URL or local target is opened. Keep the original until all links have been tested.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxdrivelink help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Review changes to inline drive links. No URL or local target is opened. Keep the original until all links have been tested.

First use is English. Select English or 简体中文, or use /lxdrivelink zh-CN or /lxdrivelink en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

修订 Markdown 交付链接中误加的盘符前导斜杠，保留代码示例，导出逆向记录。复核行内盘符链接。不会访问网址或打开本地目标。请保留原件并验证链接。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxdrivelink help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

复核行内盘符链接。不会访问网址或打开本地目标。请保留原件并验证链接。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```text
[Report](</D:/Study A/table.csv>)
[Chart](/E:/Charts/image.png)
[Guide](https://example.org/guide)
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
