# LXSharedTimeWindow

## Shared working hours

Find common working minutes across time zones, including overnight and clock changes. Choose a UTC calendar day. Enter each IANA zone and its repeating local hours. End times are exclusive.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-shared-time-window-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxwindows help`. The result panel opens above the composer. Enter the requested input and choose **Find times**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxwindows en` and `/lxwindows zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxwindows find 2027-01-15 | Asia/Shanghai 14:00-22:00 | Europe/Paris 09:00-17:00
```

2 to 8 zones, minute precision, years 2000–2099. Uses the host time zone database. No calendar access.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Choose the UTC date that contains your call. Local dates use day/month. Windows crossing UTC midnight are clipped at the day boundary.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-shared-time-window` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 跨时区协作窗口

按日期、多个时区和工作时段推算共同空档，跨日和夏令时切换按实际时刻处理，给出本地对照。选择一个 UTC 日期，再输入各 IANA 时区及当地每日时段。不包含结束时刻。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-shared-time-window-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxwindows help`。输入框上方会显示面板。按提示填写参数后点击「查找时段」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxwindows zh-CN` 或 `/lxwindows en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxwindows find 2027-01-15 | Asia/Shanghai 14:00-22:00 | Europe/Paris 09:00-17:00
```

2 至 8 个时区，精确到分钟，日期限 2000 至 2099 年。使用宿主时区库，不读取日历。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

选择通话所在的 UTC 日期。本地日期按日/月显示。跨越 UTC 午夜的区间按当天边界截取。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-shared-time-window`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
