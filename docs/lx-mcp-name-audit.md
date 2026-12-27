# LXMcpNameAudit · MCP name check / MCP 工具重名检查

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.3.0/lx-mcp-name-audit-0.3.0.tgz) · [Full instructions / 安装与卸载](../packages/lx-mcp-name-audit/README.md) · [All plugins / 全部插件](../README.md)

## English

Find duplicate MCP tool names across a names-only JSON inventory before connecting servers. Use a names-only array such as [{"server":"demo","tools":["read"]}]. Do not use a real server config.

Send `/lxmcp help` in a local session. Replace example inputs with your own.

```text
/lxmcp check tools.json
```

![Instructions in DSH Web](screenshots/lx-mcp-name-audit/help-en.png)

Two different server and tool pairs produce the same public name.

![MCP name check in DSH Web](screenshots/lx-mcp-name-audit/en.png)

Up to 512 KiB, 200 server rows and 2,000 tool names. Only server and tools fields are accepted. Output uses 1-based server.tool positions. Simulates the DSH 0.3.0-rc.5 / 0.4.0-rc.1 naming convention, including a 12-digit hexadecimal suffix for lossy normalization. No secrets, discovery, calls or comparisons with live registrations. Server IDs require 1–32 ASCII letters, digits, underscores or hyphens. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

在简化清单中推导名称并列出重复、歧义和不合法项。输入仅含名称的 JSON 数组文件，如 [{"server":"demo","tools":["read"]}]。不要提供真实配置。

在本地会话输入 `/lxmcp help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxmcp check tools.json
```

![插件用法](screenshots/lx-mcp-name-audit/help-zh-CN.png)

两组不同的服务名和工具名拼接出了同一个公开名称。

![MCP 工具重名检查实装效果](screenshots/lx-mcp-name-audit/zh-CN.png)

上限 512 KiB、200 行服务和 2000 个工具名。只接受 server 和 tools 两个字段。来源编号为从 1 开始的「服务序号.工具序号」。按 DSH 0.3.0-rc.5 / 0.4.0-rc.1 规则推导名称，需规范化时附加 12 位十六进制后缀。不需要凭据，不连接、调用或查询已有注册。服务名限 1 至 32 位英文字母、数字、下划线或连字符。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.3.0-rc.5 · Synthetic local samples / 合成本地样例
