# LXMarkupLossCheck

## Inline markup hazards

Locate possible raw tags, hard breaks and emphasis that may render unexpectedly. Inspect the line and column in the source. Escape literal syntax or use inline code for literal tags.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-markup-loss-check-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxmarkup help`. The result panel opens above the composer. Enter the requested input and choose **Locate markup**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxmarkup en` and `/lxmarkup zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxmarkup scan draft.md
```

Up to 1 MiB. Heuristics on one line at a time. The active renderer may handle the syntax differently.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Column numbers start at one in UTF-16 code units. Double-check whether the apparent markup is intentional before escaping it.

The agent can also use `lx_markup_loss_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-markup-loss-check` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 行内标记误渲染定位

在 Markdown 正文中定位容易被当作标签、强调或删除线的字符，给出逐行转义建议。按行列核对源文。对字面语法加转义，标签示例可放进行内代码。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-markup-loss-check-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxmarkup help`。输入框上方会显示面板。按提示填写参数后点击「定位标记」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxmarkup zh-CN` 或 `/lxmarkup en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxmarkup scan draft.md
```

最多 1 MiB。按单行启发式定位，实际渲染器的语法处理可能不同。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

列号按 UTF-16 代码单元从 1 开始。先确认标记是否本来就需要渲染，再决定是否转义。

助手也可以调用 `lx_markup_loss_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-markup-loss-check`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
