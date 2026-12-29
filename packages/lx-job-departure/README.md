# LXJobDeparture

## Background job check

Review background jobs owned by this session before you leave. Review running, stopping and ended jobs. Verify unknown exit codes before leaving.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-job-departure-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxjobs help`. The result panel opens above the composer. Choose **Refresh**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxjobs en` and `/lxjobs zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxjobs check
```

Uses only the live jobs registered to this session. Excludes unowned jobs, other sessions, system processes and removed records. Lists up to 24 with active jobs first. No command labels, progress, output or process control. A finished job may lack an exit code.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-job-departure` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 后台任务离场检查

按会话检查运行中和已结束作业、持续时间与未知状态。核对运行中、停止中与已结束的作业。离开前请复核未知退出码。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-job-departure-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxjobs help`。输入框上方会显示面板。点击「刷新」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxjobs zh-CN` 或 `/lxjobs en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxjobs check
```

仅查询本会话登记且仍在保留的作业。排除无归属作业、其他会话、系统进程及已清除记录。最多列出 24 项，活动作业优先。不读取命令、进度与输出，不控制进程。已结束不代表退出码已知。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-job-departure`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
