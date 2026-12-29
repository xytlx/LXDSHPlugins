# LXCatalogSourceLedger · Catalog reconciliation / 多源目录缺项追踪

[Download / 下载 lx-catalog-source-ledger-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-catalog-source-ledger-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Compare two catalog snapshots by package path to distinguish missing entries and old links.
Select reference and observed plugins.json or author index files. Filter by owner or path. Presence and source eligibility are separate.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxcattrace help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Select reference and observed plugins.json or author index files. Filter by owner or path. Presence and source eligibility are separate.

First use is English. Select English or 简体中文, or use /lxcattrace zh-CN or /lxcattrace en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

按插件子目录核对两份市场快照，区分缺项、旧链接与重复记录。选择基准和实际目录，可用作者索引或 plugins.json。可按作者、路径筛选。收录口径须另外确认。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxcattrace help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

选择基准和实际目录，可用作者索引或 plugins.json。可按作者、路径筛选。收录口径须另外确认。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "expected": [
    {
      "url": "https://github.com/example/study/tree/main/packages/notes",
      "version": "1.0.0"
    },
    {
      "url": "https://github.com/example/study/tree/main/packages/plot",
      "version": "1.0.0"
    },
    {
      "url": "https://github.com/example/study/tree/main/packages/table",
      "version": "1.0.0"
    }
  ],
  "actual": [
    {
      "url": "https://github.com/example/study/tree/main/packages/notes",
      "version": "0.9.0"
    },
    {
      "url": "https://github.com/example/study/tree/main/packages/table",
      "version": "1.0.0"
    }
  ],
  "prefix": ""
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
