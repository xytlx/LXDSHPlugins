# LXCronRehearsal

## Schedule preview

Preview the next five scheduled times in a chosen time zone and UTC. Enter five numeric Cron fields, then | and an IANA time zone. Times start after now.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-cron-rehearsal-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcron help`. The result panel opens above the composer. Enter the requested input and choose **Preview**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcron en` and `/lxcron zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxcron check 0 9 * * 1-5 | Asia/Shanghai
```

Uses the installed DSH time library. Supports the Host’s numeric five-field Cron syntax and UTC or Area/Location zones. The Host skips missing local times and uses the earlier occurrence for an overlap. Checks calendar matches only. It does not create tasks or predict delivery delays, quotas or missed runs.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-cron-rehearsal` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 定时规则时区预演

输入五段 Cron 和 IANA 时区，计算未来触发点并列出 UTC。输入五段数字 Cron 表达式，以 | 分隔 IANA 时区。从当前时刻向后预演。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-cron-rehearsal-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcron help`。输入框上方会显示面板。按提示填写参数后点击「预演」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcron zh-CN` 或 `/lxcron en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxcron check 0 9 * * 1-5 | Asia/Shanghai
```

调用本机 DSH 时间库，支持宿主的五段数字 Cron 与 UTC 或地区/城市时区。遇夏令时跳过不存在的时间，重复时刻取较早的一次。只预演日历匹配，不创建任务、不预测实际延迟、配额和漏跑。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-cron-rehearsal`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
