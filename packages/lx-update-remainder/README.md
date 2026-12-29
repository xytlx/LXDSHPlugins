# LXUpdateRemainder · Update follow-up / 插件更新失败续办单

[Download / 下载 lx-update-remainder-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-update-remainder-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Resume a failed batch review with loaded versions, install outcomes and rollback sources.
Supply the last snapshot per plugin with its target, actual loaded version and source. No automatic installs or restarts.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxupdateplan help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Supply the last snapshot per plugin with its target, actual loaded version and source. No automatic installs or restarts.

First use is English. Select English or 简体中文, or use /lxupdateplan zh-CN or /lxupdateplan en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

核实批量升级后的实际加载版本，整理未生效项与回退来源。提供每款插件的目标版本、最新加载版本和来源。仅生成后续操作单，不执行安装和重启。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxupdateplan help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

提供每款插件的目标版本、最新加载版本和来源。仅生成后续操作单，不执行安装和重启。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "updates": [
    {
      "id": "atlas",
      "want": "2",
      "loaded": "2"
    },
    {
      "id": "reports",
      "want": "3",
      "loaded": "2",
      "source": "archive",
      "previous": "2",
      "error": "bundle-in-use"
    },
    {
      "id": "search",
      "want": "1.1"
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
