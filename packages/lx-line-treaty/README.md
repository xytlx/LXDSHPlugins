# LXLineTreaty

## Line-ending policy conflicts

Compare root EditorConfig and Git line-ending rules against the actual line breaks of one UTF-8 file. Enter a target file. Root .editorconfig and .gitattributes are read alongside it.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-line-treaty-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxeolrules help`. The result panel opens above the composer. Enter the requested input and choose **Check endings**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxeolrules en` and `/lxeolrules zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxeolrules check run.cmd
```

Target up to 4 MiB. Each root rule file up to 128 KiB and 4,096 lines. Supports simple *, ** and ? patterns plus EditorConfig brace lists. Nested, global, case-folding and platform defaults require separate review.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Check reported rule lines against the actual repository. For Git, `git check-attr text eol -- run.cmd` shows the effective attributes for that path.

The agent can also use `lx_line_treaty` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-line-treaty` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 换行规则冲突核对

对指定文件匹配根目录 EditorConfig 与 Git 属性中的换行规则，列出来源行和实测差异。输入待查文件，插件会同时读取项目根目录的 .editorconfig 和 .gitattributes。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-line-treaty-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxeolrules help`。输入框上方会显示面板。按提示填写参数后点击「核对换行」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxeolrules zh-CN` 或 `/lxeolrules en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxeolrules check run.cmd
```

目标限 4 MiB。两份根规则各限 128 KiB、4,096 行。支持简单的 *、**、? 和 EditorConfig 花括号枚举。嵌套、全局、大小写折叠和平台默认规则请另查。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

按报告行号核对原配置。可另用 `git check-attr text eol -- run.cmd` 查询 Git 对该路径的实际属性。

助手也可以调用 `lx_line_treaty`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-line-treaty`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
