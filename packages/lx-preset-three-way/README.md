# LXPresetThreeWay · Three-way preset merge / 预设三方迁移

[Download / 下载 lx-preset-three-way-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-preset-three-way-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Carry local edits into updated structured presets and separate conflicts before applying anything.
Supply three JSON objects keyed by ID or arrays of unique IDs. Values merge as units. Review ordering, deletions and conflicts manually.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxweave help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Supply three JSON objects keyed by ID or arrays of unique IDs. Values merge as units. Review ordering, deletions and conflicts manually.

First use is English. Select English or 简体中文, or use /lxweave zh-CN or /lxweave en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

对照新旧默认值与本地设置，生成保留个人修改的预设草稿和冲突表。提供三份按标识索引的 JSON 对象或唯一 id 数组。逐项整体合并，顺序、删除和冲突须人工复核。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxweave help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

提供三份按标识索引的 JSON 对象或唯一 id 数组。逐项整体合并，顺序、删除和冲突须人工复核。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "base": {
    "limit": 2,
    "model": "A",
    "old": 1
  },
  "mine": {
    "limit": 3,
    "model": "B",
    "old": 1
  },
  "next": {
    "limit": 2,
    "model": "C",
    "filter": true
  }
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
