# LXAssetRelink · Attachment relinker / 丢失附件找回与重联

[Download / 下载 lx-asset-relink-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-asset-relink-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Find missing attachments in a backup by content digest and build a portable reading folder.
Provide refs with name and SHA-256, then choose a backup folder. Only a verified folder match includes real files in the ZIP.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxrelink help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Load refs with SHA-256 first, then select a trusted backup folder. The example is a manifest simulation only. Only matching selected bytes are exported. Never open untrusted attachments.

First use is English. Select English or 简体中文, or use /lxrelink zh-CN or /lxrelink en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

用内容摘要在备份中找回缺失附件，导出独立阅读目录。填入含 name 和 sha256 的 refs，再选备份文件夹。仅将实际选取且摘要相符的文件打入 ZIP。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxrelink help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

先导入含 SHA-256 的 refs，再选择可信备份目录。示例仅模拟清单，实际导出原件需选择对应文件。不要打开不可信附件。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "refs": [
    {
      "name": "A.png",
      "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    },
    {
      "name": "B.png",
      "sha256": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
    }
  ],
  "assets": [
    {
      "name": "recovered/sample.png",
      "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
