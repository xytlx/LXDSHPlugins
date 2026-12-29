# LXHostBearing

## Host and folder check

Check whether this session still points to the original project and identify the execution host. Compare the recorded project with the active folder and execution target before running tools.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-host-bearing-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxwhere help`. The result panel opens above the composer. Choose **Check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxwhere en` and `/lxwhere zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxwhere check
```

Reads the DSH session and working directory service. Compares path spelling with normalized separators on Windows. Only final folder names are displayed. The comparison cannot prove that a remote path maps to a local one or that a directory exists. No networking, listing or command execution.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-host-bearing` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 执行主机与目录核对

显示会话声明目录、有效工作目录和执行主机是否一致。运行工具前，先核对会话起始目录、当前工作区和实际执行目标。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-host-bearing-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxwhere help`。输入框上方会显示面板。点击「检查」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxwhere zh-CN` 或 `/lxwhere en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxwhere check
```

读取会话与工作目录服务，Windows 路径统一分隔符后按文本比较。仅显示目录末级名称，不判断远端挂载映射或目录是否真实存在。不联网、不扫描、不执行命令。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-host-bearing`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
