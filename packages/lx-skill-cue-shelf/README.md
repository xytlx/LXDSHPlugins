# LXSkillCueShelf

## Skill finder by task

Find registered skills by task words and separate user and model entry points. Search by name or purpose. Add | user or | model to filter who can invoke it.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-skill-cue-shelf-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxfindskill help`. The result panel opens above the composer. Enter the requested input and choose **Find skills**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxfindskill en` and `/lxfindskill zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxfindskill find table
```

Up to 5,000 visible local summaries. All terms must match a name or the first 2,048 characters of a description or use case. At most six words and 128 characters. Single-edit spelling hints are limited to names. No body is opened by this plugin.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-skill-cue-shelf` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 按用途找技能

匹配技能名称、说明与适用情形，支持按模型或用户入口过滤。输入名称或用途。加上 | user 或 | model 可按调用入口筛选。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-skill-cue-shelf-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxfindskill help`。输入框上方会显示面板。按提示填写参数后点击「找技能」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxfindskill zh-CN` 或 `/lxfindskill en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxfindskill find table
```

最多 5,000 条本地可见摘要。各词都需匹配名称、说明或适用情形。说明和适用情形各截取前 2,048 字符。查询最多 6 词、128 字符。近似拼写只查名称。本插件不读取技能正文。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-skill-cue-shelf`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
