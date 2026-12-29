# LXRunRecovery · Missed run recovery / 定时任务失败补跑单

[Download / 下载 lx-run-recovery-0.5.0.tgz](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-run-recovery-0.5.0.tgz)

Windows · DSH Web 0.3.0-rc.5 / 0.4.0-rc.1

Prepare follow-up drafts for confirmed pre-execution failures without repeating completed tasks.
Use a stable task ID, occurrence time and explicit side-effect flag. Only failed-before with sideEffect false qualifies. Nothing is sent.

1. Install the original .tgz by absolute path in Plugins. Enable it and restart when prompted.
2. Open a local project and send /lxrecoverrun help. Choose Try example, then Edit input to inspect the format. Clear before using your own data.
3. Load or paste the input below, modify values and run. Copy selected rows or export a new ZIP. Review every result before sharing.

Use a stable task ID, occurrence time and explicit side-effect flag. Only failed-before with sideEffect false qualifies. Nothing is sent.

First use is English. Select English or 简体中文, or use /lxrecoverrun zh-CN or /lxrecoverrun en. Only language is retained by the plugin. DSH may save commands. File processing is local. No independent network calls or automatic changes to the source. If input fails, check types and limits. Disable and uninstall from Plugins to remove it. Previous downloads remain.

## 简体中文

按单次触发对账，为确认未执行的失败任务生成补跑草稿，剔除已补跑项。提供稳定任务标识、触发时间与副作用标志。只有 failed-before 且 sideEffect 为 false 才列为可补跑。不会发送。

1. 插件页用原始 .tgz 绝对路径安装，启用后按提示重启。
2. 在本地项目会话发送 /lxrecoverrun help，点「试用示例」和「编辑输入」了解格式。导入自己的文件前请清空示例。
3. 参照下方数据填入或导入内容，修改后运行。可复制条目或导出 ZIP，分享前检查内容。

提供稳定任务标识、触发时间与副作用标志。只有 failed-before 且 sideEffect 为 false 才列为可补跑。不会发送。

首启英文，可手动选择「简体中文」或 English。插件只记住语言，DSH 可能保留命令。文件在本地处理，不独立联网，不自动修改原件。遇错请核对字段和限制。在插件页停用并卸载，已下载文件保留。

## Example input / 输入示例

```json
{
  "events": [
    {
      "id": "report",
      "at": "2026-11-10",
      "status": "ok",
      "sideEffect": false
    },
    {
      "id": "report",
      "at": "2026-11-11",
      "status": "failed-before",
      "sideEffect": false
    },
    {
      "id": "mail",
      "at": "2026-11-11",
      "status": "timeout",
      "sideEffect": true
    }
  ]
}
```

[MIT](LICENSE) · Independent community plugin / 独立社区插件
