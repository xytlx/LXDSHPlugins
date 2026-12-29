# LXIgnoredPathTrace · Search omission review / 文件漏搜与误报删除定位

[Download / 下载 lx-ignored-path-trace-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-ignored-path-trace-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Distinguish deletion, ignored paths and incomplete file searches using explicit evidence.
Use boolean evidence and Git rule locations. Omit unavailable fields. A missing search result is not proof of deletion.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxwhyhide help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Use boolean evidence and Git rule locations. Omit unavailable fields. A missing search result is not proof of deletion.

First use is English. Select English or 简体中文, or use /lxwhyhide zh-CN or /lxwhyhide en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

结合存在性、跟踪状态与忽略规则，区分真删除、被忽略和漏搜。采用布尔值和 Git 规则位置，缺失证据请省略。搜索缺项不能证明已删除。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxwhyhide help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

采用布尔值和 Git 规则位置，缺失证据请省略。搜索缺项不能证明已删除。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "paths": [
    {
      "path": "temp.txt",
      "exists": true,
      "tracked": false,
      "rule": ".gitignore:8:*.txt"
    },
    {
      "path": "old.md",
      "before": true,
      "exists": false
    },
    {
      "path": "main.js",
      "exists": true,
      "found": true
    },
    {
      "path": "app.bin"
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
