# LXPatchRecross

## Patch revision review

Compare two patch revisions by changed lines and separate moved edits from additions and withdrawals. Enter two unified diffs in revision order. File names and counts are shown without the patch content.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-patch-recross-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxpatchsets help`. The result panel opens above the composer. Enter the requested input and choose **Compare patches**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxpatchsets en` and `/lxpatchsets zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxpatchsets compare v1.diff | v2.diff
```

Up to 2 MiB, 500 paths, 500 hunks and 70,000 lines per UTF-8 patch. Compares ordered edits, ignoring unchanged context. Binary and metadata-only entries require manual review. No rename inference.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

To prepare the snapshot yourself in PowerShell 7, run this from your repository root. Replace existing output names with unused paths.

```powershell
git --no-optional-locks diff --no-ext-diff --no-textconv | Set-Content -Encoding utf8 v1.diff
```

After revising your work, capture a second snapshot against the same base as `v2.diff`.

The agent can also use `lx_patch_recross` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-patch-recross` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 两版补丁复核

按文件和增删内容比较两份统一差异，区分新增、撤回、只变位置与实质变动。按先后顺序输入两份统一差异，仅展示路径与统计，不显示补丁正文。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-patch-recross-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxpatchsets help`。输入框上方会显示面板。按提示填写参数后点击「对照补丁」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxpatchsets zh-CN` 或 `/lxpatchsets en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxpatchsets compare v1.diff | v2.diff
```

两份 UTF-8 补丁各限 2 MiB、500 个路径、500 段和 7 万行。按顺序核对增删内容，忽略未改动上下文。二进制与只有元数据的条目需人工核对。不推测重命名。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

如需手工导出，可在仓库根目录用 PowerShell 7 运行上方命令。请先将输出名换成未占用的路径。在调整后对相同基准再导出一次，另存为 `v2.diff`。

助手也可以调用 `lx_patch_recross`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-patch-recross`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
