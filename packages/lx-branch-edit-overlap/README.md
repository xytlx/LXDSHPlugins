# LXBranchEditOverlap

## Branch edit overlap

Compare changed original lines and insertion points between two branches. Export complete patches from the same base. Use common line ranges and boundary insertions to choose review order.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-branch-edit-overlap-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxintersect help`. The result panel opens above the composer. Enter the requested input and choose **Find overlap**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxintersect en` and `/lxintersect zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxintersect compare left.diff | right.diff
```

Up to 2 MiB per unified diff. Reports textual overlap only. No merge or conflict guarantee.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Compare git diff BASE LEFT and git diff BASE RIGHT saved in separate UTF-8 files. An insertion at an edge needs review even without common deleted lines.

The agent can also use `lx_branch_edit_overlap` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-branch-edit-overlap` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 分支改动交集

在同一基准的两份 Git 补丁中找出重叠原行和同位插入，区分仅同文件与真正交叠。从同一基线导出完整补丁。根据相交的原行与边界插入决定评审顺序。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-branch-edit-overlap-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxintersect help`。输入框上方会显示面板。按提示填写参数后点击「查找交集」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxintersect zh-CN` 或 `/lxintersect en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxintersect compare left.diff | right.diff
```

每份统一差异限 2 MiB。仅报告文本交集，不合并，也无法保证是否冲突。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

将 git diff BASE LEFT 和 git diff BASE RIGHT 分别保存为 UTF-8 文件。边界插入即使没有共同删除行也值得复核。

助手也可以调用 `lx_branch_edit_overlap`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-branch-edit-overlap`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
