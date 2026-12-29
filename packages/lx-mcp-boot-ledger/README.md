# LXMcpBootLedger · MCP startup ledger / MCP 冷启动与常驻开销定位

[Download / 下载 lx-mcp-boot-ledger-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-mcp-boot-ledger-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Measure overlapping service startup intervals and separate instructions, catalogs and tool definitions.
Use the same clock in seconds. The byte columns show instructions, catalog and loaded definitions. Change one setting and compare the export.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxmcpcost help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Use the same clock in seconds. The byte columns show instructions, catalog and loaded definitions. Change one setting and compare the export.

First use is English. Select English or 简体中文, or use /lxmcpcost zh-CN or /lxmcpcost en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

按服务拆分 MCP 启动重叠区间、说明、目录和工具定义字节。时间使用同一时钟的秒数。字节依次为说明、目录、已加载定义。修改单项后再次导出对比。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxmcpcost help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

时间使用同一时钟的秒数。字节依次为说明、目录、已加载定义。修改单项后再次导出对比。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "servers": [
    {
      "id": "docs",
      "description": "Search the project folder.",
      "start": 0,
      "end": 5,
      "catalog": [
        "search",
        "use"
      ],
      "deferred": 2
    },
    {
      "id": "plots",
      "description": "View station plots.",
      "start": 3,
      "end": 8
    },
    {
      "id": "empty"
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
