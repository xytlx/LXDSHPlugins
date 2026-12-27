# LXCopyFrontier

## Copied text boundary

Compare a saved paste with its source and find the first missing UTF-8 byte, line and column. Save the pasted text in a separate project file. Enter the source first. Clipboard access is unnecessary.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-copy-frontier-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcopied help`. The result panel opens above the composer. Enter the requested input and choose **Find boundary**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcopied en` and `/lxcopied zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxcopied compare source.txt | pasted.txt
```

Two UTF-8 files up to 12 MiB each. Compares Unicode code points and folds CR, LF and CRLF. Byte offsets include a leading byte-order mark. Does not display the text itself.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

If the result says “Prefix truncated”, resume at the indicated original byte offset. For a divergence, review the differing position before appending anything.

The agent can also use `lx_copy_frontier` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-copy-frontier` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 长文件复制断点定位

比较源文本与保存的粘贴副本，识别完整、仅换行变化、前缀截断与中间改动，给出续接位置。先将粘贴内容保存为项目内的独立文件。原文填在前面，无需访问剪贴板。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-copy-frontier-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcopied help`。输入框上方会显示面板。按提示填写参数后点击「定位断点」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcopied zh-CN` 或 `/lxcopied en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxcopied compare source.txt | pasted.txt
```

两个 UTF-8 文件各限 12 MiB。按 Unicode 码点比较，统一处理 CR、LF 与 CRLF。字节偏移包含开头的字节顺序标记。不显示文件正文。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

若显示「前缀截断」，可从标注的原文字节偏移继续。若显示「中途不同」，请先核对差异位置，再决定是否拼接。

助手也可以调用 `lx_copy_frontier`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-copy-frontier`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
