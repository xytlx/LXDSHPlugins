# LXCompactYield · Compaction results / 上下文压缩复盘

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-compact-yield-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-compact-yield/README.md) · [All plugins / 全部插件](../README.md)

## English

Review completed, failed and unfinished compactions and compare their exact coverage. Repeated coverage is counted by event number, even if the displayed range is not contiguous.

Send `/lxcompacts help` in a local session. Replace example inputs with your own.

```text
/lxcompacts audit
```

![Instructions in DSH Web](screenshots/lx-compact-yield/help-en.png)

A summary was recorded and a later compaction failed. The report separates both outcomes.

![Compaction results in DSH Web](screenshots/lx-compact-yield/en.png)

Only the last 2,048 events in this session, excluding an inherited prefix. Checks up to 150,000 recorded coverage entries. A repeated event can be expected. Covered token estimates do not measure money, output length or net space saved. Does not run compaction. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

配对压缩起止、摘要和报错，核对反复覆盖区间、耗时和估算的覆盖量。按事件编号核对重复覆盖，即使范围不连续也能区分。

在本地会话输入 `/lxcompacts help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcompacts audit
```

![插件用法](screenshots/lx-compact-yield/help-zh-CN.png)

一次压缩写入了摘要，后一次压缩失败，两类结果分开统计。

![上下文压缩复盘实装效果](screenshots/lx-compact-yield/zh-CN.png)

限本会话最近 2,048 条事件，排除分支继承记录。最多检查 150,000 条覆盖记录。重复覆盖可能正常。覆盖 token 的估计值不能代替费用、输出长度或净节省量。不会触发压缩。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
