# LXSchemaTypeCheck · Tool schema compatibility / 工具参数类型预检

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-schema-type-check-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-schema-type-check/README.md) · [All plugins / 全部插件](../README.md)

## English

Find tool parameters that may lose type information in DSH PTC. Save an array of MCP tools or a tools/list response with name and inputSchema. Inspect the reported JSON pointers before connecting.

Send `/lxschema help` in a local session. Replace example inputs with your own.

```text
/lxschema check tools.json
```

![Instructions in DSH Web](screenshots/lx-schema-type-check/help-en.png)

Look for paths ending in a constraint such as /minimum. Check the original contract before narrowing a parameter type. A flag does not prove a server error.

A tool list contains a numeric range and a union type. Review the reported fields before connecting the tools.

![Tool schema compatibility in DSH Web](screenshots/lx-schema-type-check/en.png)

Structural checks on up to 500 tools in 2 MiB. No calls to the server or full schema validation. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

检查本地 MCP 工具清单中容易触发 PTC 类型丢失的字段，给出工具名、JSON 指针和影响范围。保存含 name 和 inputSchema 的工具数组或 tools/list 响应。连接前按 JSON 指针核对风险字段。

在本地会话输入 `/lxschema help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxschema check tools.json
```

![插件用法](screenshots/lx-schema-type-check/help-zh-CN.png)

从 /minimum 等约束字段定位问题。调整参数类型前请核对原始契约，提示本身不能证明服务端出错。

清单包含数值范围和联合类型，可在接入前按路径核查。

![工具参数类型预检实装效果](screenshots/lx-schema-type-check/zh-CN.png)

仅对 2 MiB 内至多 500 个工具做结构预检。不连接服务，不做完整规范验证。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
