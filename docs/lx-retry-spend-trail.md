# LXRetrySpendTrail · Background retry costs / 后台重复请求止损看板

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.5.0/lx-retry-spend-trail-0.5.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-retry-spend-trail/README.md) · [All plugins / 全部插件](../README.md)

## English

Group repeated background failures and report measured token usage and coverage. Use ordered requests with unique IDs and sanitized input fingerprints. Tokens are observed usage, never a bill. Pause and check the affected job manually.

Send `/lxretrywatch help` in a local session. Replace example inputs with your own.

```text
/lxretrywatch demo
```

![Instructions in DSH Web](screenshots/lx-retry-spend-trail/help-en.png)

Group repeated background failures and report measured token usage and coverage.

![Background retry costs in DSH Web](screenshots/lx-retry-spend-trail/en.png)

Use ordered requests with unique IDs and sanitized input fingerprints. Tokens are observed usage, never a bill. Pause and check the affected job manually. Only language is saved.

## 简体中文

按会话归并后台重复失败，标出首次异常和已记录的用量覆盖率。按时间输入请求记录，使用唯一请求标识和脱敏输入指纹。用量不代表账单，请人工核对并暂停异常任务。

在本地会话输入 `/lxretrywatch help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxretrywatch demo
```

![插件用法](screenshots/lx-retry-spend-trail/help-zh-CN.png)

按会话归并后台重复失败，标出首次异常和已记录的用量覆盖率。

![后台重复请求止损看板实装效果](screenshots/lx-retry-spend-trail/zh-CN.png)

按时间输入请求记录，使用唯一请求标识和脱敏输入指纹。用量不代表账单，请人工核对并暂停异常任务。仅保存语言。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
