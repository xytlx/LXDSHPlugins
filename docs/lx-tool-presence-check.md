# LXToolPresenceCheck · Session tool lookup / 当前会话工具诊断

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.1.0/lx-tool-presence-check-0.1.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-tool-presence-check/README.md) · [All plugins / 全部插件](../README.md)

## English

Check the tool entries exposed to the current agent without invoking a tool. Enter a tool name exactly. Check whether the session exposes it directly or offers run_code.

Send `/lxwhich help` in a local session. Replace example inputs with your own.

```text
/lxwhich check read
```

![Instructions in DSH Web](screenshots/lx-tool-presence-check/help-en.png)

The standard agent exposes read directly. No test call was needed.

![Session tool lookup in DSH Web](screenshots/lx-tool-presence-check/en.png)

Inspects names in the current agent’s root tool catalog only. For a program-only session, verify specific bindings in the active SDK. A visible entry can still be blocked by policy or missing configuration. No test execution or global catalog scan. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

在当前 Agent 的工具目录中确认原生入口、程序化入口与不可见状态。输入准确工具名，查看本会话是否直接提供该工具或提供 run_code 入口。

在本地会话输入 `/lxwhich help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxwhich check read
```

![插件用法](screenshots/lx-tool-presence-check/help-zh-CN.png)

标准 Agent 直接提供 read 入口，检查时没有执行它。

![当前会话工具诊断实装效果](screenshots/lx-tool-presence-check/zh-CN.png)

仅检查当前 Agent 的根工具目录。程序化会话的具体绑定须核对生效中的 SDK。入口可见仍可能受权限或配置影响。不会试执行或扫描全局目录。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
