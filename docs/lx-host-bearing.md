# LXHostBearing · Host and folder check / 执行主机与目录核对

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-host-bearing-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-host-bearing/README.md) · [All plugins / 全部插件](../README.md)

## English

Check whether this session still points to the original project and identify the execution host. Compare the recorded project with the active folder and execution target before running tools.

Send `/lxwhere help` in a local session. Replace example inputs with your own.

```text
/lxwhere check
```

![Instructions in DSH Web](screenshots/lx-host-bearing/help-en.png)

The active host and project are checked with parent folders omitted from the display.

![Host and folder check in DSH Web](screenshots/lx-host-bearing/en.png)

Reads the DSH session and working directory service. Compares path spelling with normalized separators on Windows. Only final folder names are displayed. The comparison cannot prove that a remote path maps to a local one or that a directory exists. No networking, listing or command execution. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

显示会话声明目录、有效工作目录和执行主机是否一致。运行工具前，先核对会话起始目录、当前工作区和实际执行目标。

在本地会话输入 `/lxwhere help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxwhere check
```

![插件用法](screenshots/lx-host-bearing/help-zh-CN.png)

核对执行主机和项目位置，界面不显示上级路径。

![执行主机与目录核对实装效果](screenshots/lx-host-bearing/zh-CN.png)

读取会话与工作目录服务，Windows 路径统一分隔符后按文本比较。仅显示目录末级名称，不判断远端挂载映射或目录是否真实存在。不联网、不扫描、不执行命令。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
