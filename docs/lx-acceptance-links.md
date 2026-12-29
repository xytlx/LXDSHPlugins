# LXAcceptanceLinks · Acceptance traceability / 验收用例追溯包

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-acceptance-links-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-acceptance-links/README.md) · [All plugins / 全部插件](../README.md)

## English

Trace each requirement to test evidence and isolate missing, failed or skipped coverage. Use an id column in the first table. Use id, requirement and status in the second. Status is pass, fail or skip.

Send `/lxaccept help` in a local session. Replace example inputs with your own.

```text
/lxaccept trace requirements.csv | cases.csv
```

![Instructions in DSH Web](screenshots/lx-acceptance-links/help-en.png)

For requirement R1, add a case such as T1,R1,pass. Every uniquely linked case must pass before a requirement is counted as covered.
In the DSH skill chooser, select lx-acceptance-links to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

Two requirements pass. Others have failed, skipped or absent cases. An unknown requirement ID needs correction.

![Acceptance traceability in DSH Web](screenshots/lx-acceptance-links/en.png)

Two CSV or TSV files of up to 1 MiB each. Repeated identifiers require review before counting coverage. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

提供需求到测试的追溯技能，配套检查验收表的孤立需求、无主用例与缺失结果。首表含 id 列，次表含 id、requirement 和 status 列。状态使用 pass、fail、skip。

在本地会话输入 `/lxaccept help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxaccept trace requirements.csv | cases.csv
```

![插件用法](screenshots/lx-acceptance-links/help-zh-CN.png)

需求 R1 的用例可写作 T1,R1,pass。只有唯一关联的用例全部通过，才能计入覆盖。
在 DSH 技能选择器中选择 lx-acceptance-links 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

两个需求通过。其他需求存在失败、跳过或缺少用例的情况，另有未知需求编号需要修正。

![验收用例追溯包实装效果](screenshots/lx-acceptance-links/zh-CN.png)

两份 CSV 或 TSV，各限 1 MiB。重复编号需先复核，不能合并计为覆盖。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
