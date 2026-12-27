# LXHunkLandings

## Patch position check

Check where each original patch hunk matches a local file and flag ambiguous or shifted positions. Enter a unified patch for one file and the target before applying the patch.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-hunk-landings-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxhunks help`. The result panel opens above the composer. Enter the requested input and choose **Match hunks**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxhunks en` and `/lxhunks zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxhunks match update.diff | source.txt
```

UTF-8 patch up to 1 MiB and target up to 2 MiB. Exact independent matches of old lines, including final newline status. Up to 500 hunks and 150,000 lines with an 8 million comparison budget. No patch application or overlap simulation.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

To prepare the snapshot yourself in PowerShell 7, run this from your repository root. Replace existing output names with unused paths.

```powershell
git --no-optional-locks diff --no-ext-diff --no-textconv -- source.txt | Set-Content -Encoding utf8 update.diff
```

Keep the patch and supply a separate unmodified target, for example a file in a clean checkout.

The agent can also use `lx_hunk_landings` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-hunk-landings` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 补丁落点核对

将单文件统一差异与目标文本逐段比对，区分原位、唯一偏移、多处匹配及不匹配。输入单文件统一差异和应用前的目标文件。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-hunk-landings-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxhunks help`。输入框上方会显示面板。按提示填写参数后点击「核对落点」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxhunks zh-CN` 或 `/lxhunks en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxhunks match update.diff | source.txt
```

UTF-8 补丁限 1 MiB，原文限 2 MiB。逐段独立精确匹配旧行，核对文件末尾换行。最多 500 段、15 万行，核对规模限两者乘积 800 万。不应用补丁，不模拟片段间重叠。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

如需手工导出，可在仓库根目录用 PowerShell 7 运行上方命令。请先将输出名换成未占用的路径。保留补丁，另备未应用补丁的目标文件，例如干净检出中的文件。

助手也可以调用 `lx_hunk_landings`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-hunk-landings`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
