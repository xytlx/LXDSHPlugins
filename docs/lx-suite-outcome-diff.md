# LXSuiteOutcomeDiff · Test run comparison / 测试回归看板

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-suite-outcome-diff-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-suite-outcome-diff/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare JUnit outcomes by suite, class and case and review regressions before rerunning tests. Export one JUnit XML report per run. Use the status filter to separate new failures, recoveries, skips and missing cases.

Send `/lxtestdiff help` in a local session. Replace example inputs with your own.

```text
/lxtestdiff compare before.xml | after.xml
```

![Instructions in DSH Web](screenshots/lx-suite-outcome-diff/help-en.png)

Expand a row to compare previous and current states. A disappearing case is not a pass. Duplicate identities are excluded from the transition count.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

A comparison of two sample suites highlights a new failure, a recovered case, a persistent failure and a missing test.

![Test run comparison in DSH Web](screenshots/lx-suite-outcome-diff/en.png)

Each XML up to 2 MiB. Standard testcase elements only. Duplicate keys stay ambiguous. Failure details are hidden. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

对照两次 JUnit XML，区分新增失败、已恢复、持续失败、跳过及消失的用例，按套件和状态筛查。每次运行导出一份 JUnit XML。按状态筛选新增失败、恢复、跳过及消失的用例。

在本地会话输入 `/lxtestdiff help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxtestdiff compare before.xml | after.xml
```

![插件用法](screenshots/lx-suite-outcome-diff/help-zh-CN.png)

展开条目对比前后状态。用例消失不等于通过。重复标识单列，不计入状态转换。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

两份样例报告对比后可看到新增失败、已恢复、持续失败和消失的用例。

![测试回归看板实装效果](screenshots/lx-suite-outcome-diff/zh-CN.png)

每份 XML 限 2 MiB。仅处理常见 testcase 元素。重复键单列，隐藏失败正文。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
