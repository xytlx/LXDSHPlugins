# LXChangeOriginBands · Concurrent edit review / 并发改动分离评审

[Download / 下载 lx-change-origin-bands-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-change-origin-bands-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Separate uniquely supported changes from overlaps and unattributed edits.
Use a diff list and per-session evidence. Match exact base, path and patch. A timestamp alone cannot establish authorship.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxwhochanged help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Use a diff list and per-session evidence. Match exact base, path and patch. A timestamp alone cannot establish authorship.

First use is English. Select English or 简体中文, or use /lxwhochanged zh-CN or /lxwhochanged en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

用基准、路径和差异内容复核并发会话的改动归属，单列重叠和未知项。输入差异列表和各会话证据，仅按基准、路径与差异原文精确匹配。无法单凭时间戳认领。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxwhochanged help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

输入差异列表和各会话证据，仅按基准、路径与差异原文精确匹配。无法单凭时间戳认领。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "diff": [
    {
      "id": "A",
      "base": "v1",
      "path": "src/a.js",
      "patch": "+run()"
    },
    {
      "id": "B",
      "base": "v1",
      "path": "src/b.js",
      "patch": "+test()"
    }
  ],
  "evidence": [
    {
      "session": "A1",
      "base": "v1",
      "path": "src/a.js",
      "patch": "+run()"
    },
    {
      "session": "B1",
      "base": "v1",
      "path": "src/b.js",
      "patch": "+test()"
    },
    {
      "session": "B2",
      "base": "v1",
      "path": "src/b.js",
      "patch": "+test()"
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
