# LXHostVersionPairing · Two-host version picker / 双宿主兼容选版单

[Download / 下载 lx-host-version-pairing-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-host-version-pairing-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Find declared package versions shared by two DSH hosts and identify packages that need separate releases.
Enter two full host versions and package manifests. Use exact versions, comparisons, caret, tilde, star or double-bar alternatives. Installation still needs testing.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxpickver help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Enter two full host versions and package manifests. Use exact versions, comparisons, caret, tilde, star or double-bar alternatives. Installation still needs testing.

First use is English. Select English or 简体中文, or use /lxpickver zh-CN or /lxpickver en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

按两版宿主计算插件声明兼容交集，区分需分版安装和未知项。填两个完整宿主版本与包清单。支持完整版本、比较符、波浪号、脱字符、星号和双竖线分支。仍需实装验证。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxpickver help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

填两个完整宿主版本与包清单。支持完整版本、比较符、波浪号、脱字符、星号和双竖线分支。仍需实装验证。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "hosts": [
    "0.3.0-rc.5",
    "0.4.0-rc.1"
  ],
  "packages": [
    {
      "name": "analysis",
      "version": "1.0.0",
      "engines": {
        "dsh": "0.3.0-rc.5 || 0.4.0-rc.1"
      }
    },
    {
      "name": "legacy",
      "version": "1.0.0",
      "engines": {
        "dsh": "0.3.0-rc.5"
      }
    },
    {
      "name": "legacy",
      "version": "2.0.0",
      "engines": {
        "dsh": "0.4.0-rc.1"
      }
    },
    {
      "name": "draft",
      "version": "1.0.0"
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
