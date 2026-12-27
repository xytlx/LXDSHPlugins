# LXJobDeparture · Background job check / 后台任务离场检查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.0/lx-job-departure-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-job-departure/README.md) · [All plugins / 全部插件](../README.md)

## English

Review background jobs owned by this session before you leave. Review running, stopping and ended jobs. Verify unknown exit codes before leaving.

Send `/lxjobs help` in a local session. Replace example inputs with your own.

```text
/lxjobs check
```

![Instructions in DSH Web](screenshots/lx-job-departure/help-en.png)

A synthetic job is active in this session. The plugin does not read its output.

![Background job check in DSH Web](screenshots/lx-job-departure/en.png)

Uses only the live jobs registered to this session. Excludes unowned jobs, other sessions, system processes and removed records. Lists up to 24 with active jobs first. No command labels, progress, output or process control. A finished job may lack an exit code. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按会话检查运行中和已结束作业、持续时间与未知状态。核对运行中、停止中与已结束的作业。离开前请复核未知退出码。

在本地会话输入 `/lxjobs help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxjobs check
```

![插件用法](screenshots/lx-job-departure/help-zh-CN.png)

当前会话中有一个合成测试作业正在运行，插件没有读取作业输出。

![后台任务离场检查实装效果](screenshots/lx-job-departure/zh-CN.png)

仅查询本会话登记且仍在保留的作业。排除无归属作业、其他会话、系统进程及已清除记录。最多列出 24 项，活动作业优先。不读取命令、进度与输出，不控制进程。已结束不代表退出码已知。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

In 0.4.0-rc.1 a command can be running in the foreground without appearing here. Refresh after it moves to the background.

在 0.4.0-rc.1 中，前台运行的任务可能尚未列入清单，请在转入后台后刷新。

![Empty job list](screenshots/lx-job-departure/initial-en.png)
![后台作业清单为空](screenshots/lx-job-departure/initial-zh-CN.png)

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
