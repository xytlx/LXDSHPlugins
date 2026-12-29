# LXRetrySpendTrail · Background retry costs / 后台重复请求止损看板

[Download / 下载 lx-retry-spend-trail-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-retry-spend-trail-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Group repeated background failures and report measured token usage and coverage.
Use ordered requests with unique IDs and sanitized input fingerprints. Tokens are observed usage, never a bill. Pause and check the affected job manually.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxretrywatch help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Use ordered requests with unique IDs and sanitized input fingerprints. Tokens are observed usage, never a bill. Pause and check the affected job manually.

First use is English. Select English or 简体中文, or use /lxretrywatch zh-CN or /lxretrywatch en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

按会话归并后台重复失败，标出首次异常和已记录的用量覆盖率。按时间输入请求记录，使用唯一请求标识和脱敏输入指纹。用量不代表账单，请人工核对并暂停异常任务。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxretrywatch help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

按时间输入请求记录，使用唯一请求标识和脱敏输入指纹。用量不代表账单，请人工核对并暂停异常任务。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "events": [
    {
      "id": "0",
      "at": "09:00",
      "kind": "compact",
      "session": "lab",
      "input": "v3",
      "error": "limit",
      "tokens": 800
    },
    {
      "id": "1",
      "at": "09:01",
      "kind": "compact",
      "session": "lab",
      "input": "v3",
      "error": "limit",
      "tokens": null
    },
    {
      "id": "2",
      "at": "09:02",
      "kind": "compact",
      "session": "lab",
      "input": "v3",
      "error": "limit",
      "tokens": 800
    },
    {
      "id": "3",
      "at": "09:03",
      "kind": "summary",
      "session": "lab",
      "input": "v3",
      "error": "limit",
      "tokens": 800
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
