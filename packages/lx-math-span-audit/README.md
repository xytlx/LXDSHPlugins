# LXMathSpanAudit

## Math delimiter review

Locate likely currency collisions, missing math delimiters and display blocks crossing blank lines in Markdown. Enter a Markdown file. Review each flagged line and the suggested closing symbols.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-math-span-audit-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxmath help`. The result panel opens above the composer. Enter the requested input and choose **Check math**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxmath en` and `/lxmath zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxmath check notes.md
```

UTF-8 up to 2 MiB and 60,000 lines. Skips fenced code, indented code and single-line code spans. Heuristics may flag valid math. Multiline inline spans and nested containers require manual checks.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Checks `$…$`, `$$…$$`, `\(…\)` and `\[…\]`. A literal price can be written as `\$10`. Long lines are limited to 32,768 UTF-16 units.

The agent can also use `lx_math_span_audit` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-math-span-audit` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · Markdown 公式边界

检查 Markdown 中可疑货币符、数学块开闭和代码围栏冲突，给出行号及修订提示。输入 Markdown 文件，逐行核对标记与建议的结束符。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-math-span-audit-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxmath help`。输入框上方会显示面板。按提示填写参数后点击「检查公式」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxmath zh-CN` 或 `/lxmath en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxmath check notes.md
```

UTF-8 限 2 MiB、6 万行。跳过围栏代码、缩进代码和单行代码跨度。启发式提示可能误报。跨行行内代码与复杂嵌套请人工核对。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

检查 `$…$`、`$$…$$`、`\(…\)` 与 `\[…\]`。金额可写成 `\$10`。单行限 32,768 个 UTF-16 码元。

助手也可以调用 `lx_math_span_audit`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-math-span-audit`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
