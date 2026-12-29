# LXHeadingLinkMap

## Heading link repair

Create a nested table of contents and locate broken same-page links. Copy the generated outline. Check duplicate headings and link suggestions against the target renderer.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-heading-link-map-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxoutline help`. The result panel opens above the composer. Enter the requested input and choose **Build contents**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxoutline en` and `/lxoutline zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxoutline build guide.md
```

Up to 1 MiB. ATX headings and inline fragment links using an approximate GitHub-style slug.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Check links with capitalization changes first. If the destination uses custom anchor rules, verify the preview before pasting.

The agent can also use `lx_heading_link_map` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-heading-link-map` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 文档目录与锚点修正

生成可复制的 Markdown 分级目录，逐条核对本文锚点，列出重名标题和失效跳转。可复制生成的分级目录。按实际渲染器复核重复标题和修正建议。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-heading-link-map-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxoutline help`。输入框上方会显示面板。按提示填写参数后点击「生成目录」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxoutline zh-CN` 或 `/lxoutline en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxoutline build guide.md
```

最多 1 MiB，仅处理井号标题和内联页内链接。锚点按近似 GitHub 的规则生成。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

优先核对大小写变化。目标平台可能使用自定义锚点规则，粘贴前先预览。

助手也可以调用 `lx_heading_link_map`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-heading-link-map`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
