# LXDecodeRateTrend · Generation speed trend / 生成速度趋势看板

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-decode-rate-trend-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-decode-rate-trend/README.md) · [All plugins / 全部插件](../README.md)

## English

Compare recorded output rates and a time-weighted aggregate across session steps. Use the bars to find slow steps. Inspect the event number and measured interval before comparing another model.

Send `/lxrates help` in a local session. Replace example inputs with your own.

```text
/lxrates showrates
```

![Instructions in DSH Web](screenshots/lx-decode-rate-trend/help-en.png)

Select a row for its token count and recorded UTC interval. The overall rate divides summed tokens by summed decode time.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

Timed synthetic steps have different lengths and output counts. The summary reports their weighted rate.

![Generation speed trend in DSH Web](screenshots/lx-decode-rate-trend/en.png)

Last 2,048 events. Only measured decode intervals with recorded usage. Retried steps are separate. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按会话步骤呈现输出速率走势与加权均值，分开缺失数据和含重试样本，点选查看时间范围。用条形图定位慢步骤，对比模型前请先核对事件号和测量区间。

在本地会话输入 `/lxrates help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxrates showrates
```

![插件用法](screenshots/lx-decode-rate-trend/help-zh-CN.png)

点开一行可查看词元数量与 UTC 时间范围。整体速率按总词元数除以总解码时间。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

合成步骤的时长和输出量各不相同，汇总展示按时间加权的速率。

![生成速度趋势看板实装效果](screenshots/lx-decode-rate-trend/zh-CN.png)

最近 2,048 个事件，仅统计有用量和有效解码时长的步骤。重试步骤单列。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
