# LXLocaleStitch

## Translation key parity

Check two JSON translations for missing keys, type mismatches, blank strings and changed placeholders. Enter the reference first. Paths use JSON Pointer escaping and array indices start at zero.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-locale-stitch-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxlocales help`. The result panel opens above the composer. Enter the requested input and choose **Compare locales**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxlocales en` and `/lxlocales zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxlocales compare en.json | zh-CN.json
```

Up to 2 MiB per UTF-8 file, 60,000 entries and 64 levels. Checks simple braces, double braces and common printf formats. Repeated JSON keys resolve to the last value. Does not judge wording or full ICU syntax.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

A `~1` in a path represents `/` and `~0` represents `~`. Names such as `{user}` can move, while `%s %d` keeps the argument order.

The agent can also use `lx_locale_stitch` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-locale-stitch` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 双语资源缺项核对

对照两个 JSON 语言包，定位缺键、值类型、空串及占位符数量差异。先填基准文件。路径使用 JSON Pointer 转义，数组下标从零起。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-locale-stitch-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxlocales help`。输入框上方会显示面板。按提示填写参数后点击「核对语言包」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxlocales zh-CN` 或 `/lxlocales en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxlocales compare en.json | zh-CN.json
```

UTF-8 文件各限 2 MiB，共限 6 万项、64 层。核对简单花括号、双花括号与常用 printf 格式。重复键按末值处理。不评价译文质量，不完整解析 ICU。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

路径中 `~1` 表示 `/`，`~0` 表示 `~`。`{user}` 这类命名参数可以换序，`%s %d` 按实参顺序核对。

助手也可以调用 `lx_locale_stitch`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-locale-stitch`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
