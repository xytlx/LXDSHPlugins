# LXImageRequestSize

## Image request budget

Estimate the Base64 payload of local images before attaching them. Enter up to 12 images separated by |. An optional limit comes first. Default 4 MiB.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-image-request-size-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lximages help`. The result panel opens above the composer. Enter the requested input and choose **Estimate**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lximages en` and `/lximages zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lximages check 1 MiB | plot.png | chart.jpg
```

Reads up to 64 KiB of each PNG, GIF, JPEG or WebP header. Headers cannot establish image integrity. Base64 size is calculated independently for each file. Excludes JSON, URLs, other fields and server processing. Set a positive whole number of B, KiB or MiB.

Copy report copies the current result only when selected.

The agent can also use `lx_images_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-image-request-size` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 图片请求体积预算

对选中的本地图片识别格式和尺寸，计算逐图 Base64 净载荷和合计。用 | 分隔最多 12 张图。可将预算放在首项，默认 4 MiB。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-image-request-size-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lximages help`。输入框上方会显示面板。按提示填写参数后点击「估算」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lximages zh-CN` 或 `/lximages en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lximages check 1 MiB | plot.png | chart.jpg
```

读取每个 PNG、GIF、JPEG 或 WebP 文件前 64 KiB 的格式与尺寸，不保证图片完整。按每张图单独计算 Base64，未计入 JSON、网址、其他字段和服务端处理。预算支持正整数 B、KiB 或 MiB。

仅在点击「复制报告」时写入当前结果。

助手也可以调用 `lx_images_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-image-request-size`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
