# LXCronRehearsal · Schedule preview / 定时规则时区预演

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.2.0/lx-cron-rehearsal-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-cron-rehearsal/README.md) · [All plugins / 全部插件](../README.md)

## English

Preview the next five scheduled times in a chosen time zone and UTC. Enter five numeric Cron fields, then | and an IANA time zone. Times start after now.

Send `/lxcron help` in a local session. Replace example inputs with your own.

```text
/lxcron check 0 9 * * 1-5 | Asia/Shanghai
```

![Instructions in DSH Web](screenshots/lx-cron-rehearsal/help-en.png)

The next five weekday matches at 09:00 in Shanghai are shown alongside UTC.

![Schedule preview in DSH Web](screenshots/lx-cron-rehearsal/en.png)

Uses the installed DSH time library. Supports the Host’s numeric five-field Cron syntax and UTC or Area/Location zones. The Host skips missing local times and uses the earlier occurrence for an overlap. Checks calendar matches only. It does not create tasks or predict delivery delays, quotas or missed runs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

输入五段 Cron 和 IANA 时区，计算未来触发点并列出 UTC。输入五段数字 Cron 表达式，以 | 分隔 IANA 时区。从当前时刻向后预演。

在本地会话输入 `/lxcron help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxcron check 0 9 * * 1-5 | Asia/Shanghai
```

![插件用法](screenshots/lx-cron-rehearsal/help-zh-CN.png)

预演上海时区工作日 09:00 的未来五次触发点，同时显示 UTC。

![定时规则时区预演实装效果](screenshots/lx-cron-rehearsal/zh-CN.png)

调用本机 DSH 时间库，支持宿主的五段数字 Cron 与 UTC 或地区/城市时区。遇夏令时跳过不存在的时间，重复时刻取较早的一次。只预演日历匹配，不创建任务、不预测实际延迟、配额和漏跑。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
