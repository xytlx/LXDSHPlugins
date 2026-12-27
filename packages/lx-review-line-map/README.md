# LXReviewLineMap

## Review line mapping

Map review comments from old file lines to new locations in a saved patch. Enter a path relative to the repository and comma-separated original line numbers. Re-anchor removed lines manually.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-review-line-map-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxlinemap help`. The result panel opens above the composer. Enter the requested input and choose **Map lines**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxlinemap en` and `/lxlinemap zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxlinemap map review.diff | src/main.js | 2,5,9
```

Complete unified diff up to 2 MiB and 100 queries. Lines outside hunks use offsets. File length cannot be verified.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Use git diff --no-color BASE HEAD > review.diff with your own refs. An offset outside the hunks assumes the line exists in the original.

The agent can also use `lx_review_line_map` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-review-line-map` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 评审行号迁移

按统一补丁将旧文件行号映射到新位置，标出被删除、重命名或需要重新定位的评论。输入仓库相对路径和逗号分隔的原始行号。被移除的行需人工重定位。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-review-line-map-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxlinemap help`。输入框上方会显示面板。按提示填写参数后点击「迁移行号」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxlinemap zh-CN` 或 `/lxlinemap en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxlinemap map review.diff | src/main.js | 2,5,9
```

完整统一差异最多 2 MiB、100 个行号。块外按偏移推算，无法核实原文件长度。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

可用 git diff --no-color BASE HEAD > review.diff 导出，替换成自己的版本。块外偏移假设原始行号存在。

助手也可以调用 `lx_review_line_map`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-review-line-map`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
