# LXRunInputGates

## Run prerequisite checks

Check local files and required text markers against a preflight manifest. Include path and marker columns. Leave the marker empty for a nonempty file check. Only use a trusted manifest.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-run-input-gates-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxprecheck help`. The result panel opens above the composer. Enter the requested input and choose **Check inputs**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxprecheck en` and `/lxprecheck zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxprecheck check inputs.tsv
```

Up to 24 entries. Marker checks read UTF-8 up to 512 KiB each. Unavailable or disallowed paths never pass.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Use path,marker as the header. Example row — report.md,Approved. An empty marker requires at least one readable byte. Unavailable files need a manual path and permission check.

The agent can also use `lx_run_input_gates` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-run-input-gates` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 运行前置条件清单

按清单核对项目内输入文件是否可读、非空以及是否包含要求的标记，输出逐项放行依据。需要 path 和 marker 列。标记留空时仅要求文件非空。只使用可信清单。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-run-input-gates-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxprecheck help`。输入框上方会显示面板。按提示填写参数后点击「核对输入」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxprecheck zh-CN` 或 `/lxprecheck en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxprecheck check inputs.tsv
```

最多 24 项，标记检查每份最多读取 512 KiB UTF-8 文本。不可用或不允许的路径一律不通过。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

表头使用 path,marker。样例行可写作 report.md,Approved。标记为空时至少要能读取一个字节。不可用的文件需复核路径与权限。

助手也可以调用 `lx_run_input_gates`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-run-input-gates`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
