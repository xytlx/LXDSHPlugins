# LXEncodingScout

## Encoding and line endings

Detect invalid byte sequences, mixed line endings and replacement characters before text import. Check a local file before choosing an encoding. Byte offsets start at zero.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-encoding-scout-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxencoding help`. The result panel opens above the composer. Enter the requested input and choose **Check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxencoding en` and `/lxencoding zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxencoding check measurements.txt
```

Up to 4 MiB. Tests UTF-8 and BOM-marked UTF-16. A first invalid sequence is reported by starting byte offset. A UTF-32 BOM is identified without decoding. Valid bytes alone cannot prove the original encoding. No conversion or file writes.

Copy report copies the current result only when selected.

The agent can also use `lx_encoding_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-encoding-scout` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 文本编码与换行诊断

识别 UTF-8、BOM、异常字节、混合换行和替换字符。选择编码前先检查本地文件。字节位置从 0 起算。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-encoding-scout-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxencoding help`。输入框上方会显示面板。按提示填写参数后点击「检查」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxencoding zh-CN` 或 `/lxencoding en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxencoding check measurements.txt
```

上限 4 MiB。严格检查 UTF-8 和有 BOM 的 UTF-16。无效序列标注首个异常序列起始字节。UTF-32 仅识别 BOM。字节有效不能证明原始编码，不转码、不覆盖文件。

仅在点击「复制报告」时写入当前结果。

助手也可以调用 `lx_encoding_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-encoding-scout`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
