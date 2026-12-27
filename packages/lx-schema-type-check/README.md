# LXSchemaTypeCheck

## Tool schema compatibility

Find tool parameters that may lose type information in DSH PTC. Save an array of MCP tools or a tools/list response with name and inputSchema. Inspect the reported JSON pointers before connecting.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-schema-type-check-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxschema help`. The result panel opens above the composer. Enter the requested input and choose **Check schemas**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxschema en` and `/lxschema zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxschema check tools.json
```

Structural checks on up to 500 tools in 2 MiB. No calls to the server or full schema validation.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Look for paths ending in a constraint such as /minimum. Check the original contract before narrowing a parameter type. A flag does not prove a server error.

The agent can also use `lx_schema_type_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-schema-type-check` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 工具参数类型预检

检查本地 MCP 工具清单中容易触发 PTC 类型丢失的字段，给出工具名、JSON 指针和影响范围。保存含 name 和 inputSchema 的工具数组或 tools/list 响应。连接前按 JSON 指针核对风险字段。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-schema-type-check-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxschema help`。输入框上方会显示面板。按提示填写参数后点击「核对参数」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxschema zh-CN` 或 `/lxschema en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxschema check tools.json
```

仅对 2 MiB 内至多 500 个工具做结构预检。不连接服务，不做完整规范验证。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

从 /minimum 等约束字段定位问题。调整参数类型前请核对原始契约，提示本身不能证明服务端出错。

助手也可以调用 `lx_schema_type_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-schema-type-check`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
