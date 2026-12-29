# LXRestoreTrial · Backup restore trial / 升级前备份还原演练

[Download / 下载 lx-restore-trial-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-restore-trial-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Compare two folders through a temporary restore and check every file by SHA-256.
Choose original then backup folders. Confirm their locations independently. JSON compares manifests only. Plain files, no archives.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxrestoretest help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Manifest matches alone do not verify restoration. For a local drill extract the package. Run node src/restore.js SOURCE BACKUP EMPTY with Node.js 24. Use static, trusted, local directories on separate source and backup volumes. The temporary copy is removed. Do not change paths during the test.

First use is English. Select English or 简体中文, or use /lxrestoretest zh-CN or /lxrestoretest en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

把备份试还原到浏览器临时区，逐文件核对相对路径及 SHA-256。依次选择原件、备份文件夹。请自行确认位置独立。JSON 只比较清单，文件夹须已解包。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxrestoretest help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

清单相同仅证明记录相符。解包后用 Node.js 24 运行 node src/restore.js 源目录 备份目录 独立空目录 --zh-CN。仅使用可信、静止的本地副本，源和备份必须跨卷。工具清理自己新建的临时副本。演练期间请勿改动目录。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "original": {
    "survey.csv": "d12c",
    "draft.md": "770b",
    "map.png": "119d"
  },
  "backup": {
    "survey.csv": "d12c",
    "map.png": "33de"
  },
  "independent": true
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
