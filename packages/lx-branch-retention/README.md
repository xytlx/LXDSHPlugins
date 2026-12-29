# LXBranchRetention

## Branch retention review

Review branch retention reasons before removing a worktree or branch. Export a tab-separated inventory as shown in Help. Check upstream and worktree status first. Paths are hidden.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-branch-retention-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxbranches help`. The result panel opens above the composer. Enter the requested input and choose **Review branches**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxbranches en` and `/lxbranches zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxbranches review branches.tsv
```

Up to 1 MiB. English track labels or the documented fields. A synced branch is only a review candidate. Nothing is deleted.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

In a UTF-8 terminal save git branch --format="%(HEAD)%09%(refname:short)%09%(upstream:short)%09%(upstream:track,nobracket)%09%(worktreepath)" > branches.tsv. Use English tracking labels. No header row.

The agent can also use `lx_branch_retention` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-branch-retention` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 分支清理前核对

检查 Git 分支清单的上游、领先落后、当前分支和工作树占用，逐项给出保留依据。按帮助示例导出制表符分隔的清单。优先核对上游与工作树占用。结果隐藏工作树路径。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-branch-retention-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxbranches help`。输入框上方会显示面板。按提示填写参数后点击「核对分支」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxbranches zh-CN` 或 `/lxbranches en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxbranches review branches.tsv
```

最多 1 MiB，使用英文跟踪状态或文档字段。已同步的分支仅供人工复核，不执行删除。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

使用 UTF-8 终端保存 git branch --format="%(HEAD)%09%(refname:short)%09%(upstream:short)%09%(upstream:track,nobracket)%09%(worktreepath)" > branches.tsv。用英文跟踪状态，不加表头。

助手也可以调用 `lx_branch_retention`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-branch-retention`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
