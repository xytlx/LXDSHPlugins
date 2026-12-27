# LXSharedTimeWindow · Shared working hours / 跨时区协作窗口

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-shared-time-window-0.4.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-shared-time-window/README.md) · [All plugins / 全部插件](../README.md)

## English

Find common working minutes across time zones, including overnight and clock changes. Choose a UTC calendar day. Enter each IANA zone and its repeating local hours. End times are exclusive.

Send `/lxwindows help` in a local session. Replace example inputs with your own.

```text
/lxwindows find 2027-01-15 | Asia/Shanghai 14:00-22:00 | Europe/Paris 09:00-17:00
```

![Instructions in DSH Web](screenshots/lx-shared-time-window/help-en.png)

Choose the UTC date that contains your call. Local dates use day/month. Windows crossing UTC midnight are clipped at the day boundary.

The selected day offers a six-hour overlap between Shanghai and Paris. The display includes UTC and both local ranges.

![Shared working hours in DSH Web](screenshots/lx-shared-time-window/en.png)

2 to 8 zones, minute precision, years 2000–2099. Uses the host time zone database. No calendar access. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按日期、多个时区和工作时段推算共同空档，跨日和夏令时切换按实际时刻处理，给出本地对照。选择一个 UTC 日期，再输入各 IANA 时区及当地每日时段。不包含结束时刻。

在本地会话输入 `/lxwindows help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxwindows find 2027-01-15 | Asia/Shanghai 14:00-22:00 | Europe/Paris 09:00-17:00
```

![插件用法](screenshots/lx-shared-time-window/help-zh-CN.png)

选择通话所在的 UTC 日期。本地日期按日/月显示。跨越 UTC 午夜的区间按当天边界截取。

指定日期上海与巴黎有六小时重叠时段。同时列出 UTC 和两地时间。

![跨时区协作窗口实装效果](screenshots/lx-shared-time-window/zh-CN.png)

2 至 8 个时区，精确到分钟，日期限 2000 至 2099 年。使用宿主时区库，不读取日历。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
