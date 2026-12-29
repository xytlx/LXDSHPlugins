# LXMcpNameAudit

## MCP name check

Find duplicate MCP tool names across a names-only JSON inventory before connecting servers. Use a names-only array such as [{"server":"demo","tools":["read"]}]. Do not use a real server config.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-mcp-name-audit-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxmcp help`. The result panel opens above the composer. Enter the requested input and choose **Check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxmcp en` and `/lxmcp zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxmcp check tools.json
```

Up to 512 KiB, 200 server rows and 2,000 tool names. Only server and tools fields are accepted. Output uses 1-based server.tool positions. Simulates the DSH 0.3.0-rc.5 / 0.4.0-rc.1 naming convention, including a 12-digit hexadecimal suffix for lossy normalization. No secrets, discovery, calls or comparisons with live registrations. Server IDs require 1–32 ASCII letters, digits, underscores or hyphens.

Copy report copies the current result only when selected.

The agent can also use `lx_mcp_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-mcp-name-audit` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · MCP 工具重名检查

在简化清单中推导名称并列出重复、歧义和不合法项。输入仅含名称的 JSON 数组文件，如 [{"server":"demo","tools":["read"]}]。不要提供真实配置。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-mcp-name-audit-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxmcp help`。输入框上方会显示面板。按提示填写参数后点击「检查」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxmcp zh-CN` 或 `/lxmcp en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxmcp check tools.json
```

上限 512 KiB、200 行服务和 2000 个工具名。只接受 server 和 tools 两个字段。来源编号为从 1 开始的「服务序号.工具序号」。按 DSH 0.3.0-rc.5 / 0.4.0-rc.1 规则推导名称，需规范化时附加 12 位十六进制后缀。不需要凭据，不连接、调用或查询已有注册。服务名限 1 至 32 位英文字母、数字、下划线或连字符。

仅在点击「复制报告」时写入当前结果。

助手也可以调用 `lx_mcp_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-mcp-name-audit`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
