# LXPatchModeAudit

## Non-text patch changes

Flag mode changes, submodules, symlinks, renames and binary updates outside the textual diff. Save a Git patch with extended headers. Check every non-text change against the intended commit.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-patch-mode-audit-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxmodes help`. The result panel opens above the composer. Enter the requested input and choose **Review metadata**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxmodes en` and `/lxmodes zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxmodes scan review.diff
```

Up to 2 MiB and 500 files. No binary decoding or repository access. Only visible metadata is counted.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Export git diff --no-color BASE HEAD > review.diff. A mode entry can represent creation or deletion. Look up the indicated paths before approving.

The agent can also use `lx_patch_mode_audit` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-patch-mode-audit` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 补丁非正文变更核查

从 Git 补丁中提取文件模式、符号链接、子模块、改名和二进制变化，避免只读正文。保存包含扩展头的 Git 补丁，逐一核对非正文改动是否符合提交目的。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-patch-mode-audit-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxmodes help`。输入框上方会显示面板。按提示填写参数后点击「核对元数据」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxmodes zh-CN` 或 `/lxmodes en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxmodes scan review.diff
```

最多 2 MiB、500 个文件。不解码二进制，不访问仓库。仅统计补丁可见的元数据。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

可用 git diff --no-color BASE HEAD > review.diff 导出。模式变化也可能来自新建或删除，批准前核对路径。

助手也可以调用 `lx_patch_mode_audit`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-patch-mode-audit`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
