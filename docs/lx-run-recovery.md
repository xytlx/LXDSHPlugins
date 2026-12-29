# LXRunRecovery · Missed run recovery / 定时任务失败补跑单

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-run-recovery-0.5.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-run-recovery/README.md) · [All plugins / 全部插件](../README.md)

## English

Prepare follow-up drafts for confirmed pre-execution failures without repeating completed tasks. Use a stable task ID, occurrence time and explicit side-effect flag. Only failed-before with sideEffect false qualifies. Nothing is sent.

Send `/lxrecoverrun help` in a local session. Replace example inputs with your own.

```text
/lxrecoverrun demo
```

![Instructions in DSH Web](screenshots/lx-run-recovery/help-en.png)

Prepare follow-up drafts for confirmed pre-execution failures without repeating completed tasks.

![Missed run recovery in DSH Web](screenshots/lx-run-recovery/en.png)

Use a stable task ID, occurrence time and explicit side-effect flag. Only failed-before with sideEffect false qualifies. Nothing is sent. Only language is saved.

## 简体中文

按单次触发对账，为确认未执行的失败任务生成补跑草稿，剔除已补跑项。提供稳定任务标识、触发时间与副作用标志。只有 failed-before 且 sideEffect 为 false 才列为可补跑。不会发送。

在本地会话输入 `/lxrecoverrun help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrecoverrun demo
```

![插件用法](screenshots/lx-run-recovery/help-zh-CN.png)

按单次触发对账，为确认未执行的失败任务生成补跑草稿，剔除已补跑项。

![定时任务失败补跑单实装效果](screenshots/lx-run-recovery/zh-CN.png)

提供稳定任务标识、触发时间与副作用标志。只有 failed-before 且 sideEffect 为 false 才列为可补跑。不会发送。仅保存语言。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
