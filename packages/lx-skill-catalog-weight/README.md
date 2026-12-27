# LXSkillCatalogWeight

## Skill catalog sizing

Measure UTF-8 description bytes by skill provider and invocation visibility. Use a local session with skills enabled. Check the biggest descriptions before revising your own catalog.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-skill-catalog-weight-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxskillsize help`. The result panel opens above the composer. Choose **Measure catalog**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxskillsize en` and `/lxskillsize zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxskillsize scan
```

Up to 5,000 listed skills. Measures descriptions, not model tokens or actual prompt usage. No skill bodies are loaded.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

A description only counts toward model visibility if the provider marks it model-invocable. The top descriptions can guide manual cleanup.
In the DSH skill chooser, select lx-skill-catalog-weight to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-skill-catalog-weight` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 技能目录负担分析包

提供目录精简技能，配套统计当前可见技能名和描述的字节量，按提供方给出占比和大项。在启用技能的本地会话中使用。修改自有目录前，先核对描述占用较大的条目。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-skill-catalog-weight-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxskillsize help`。输入框上方会显示面板。点击「测量目录」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxskillsize zh-CN` 或 `/lxskillsize en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxskillsize scan
```

最多 5,000 条，以描述字节数为准，无法代表模型词元或实际提示用量。不加载技能正文。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

仅在提供方标为模型可调用时，描述才纳入模型可见量。可从较长描述入手人工精简。
在 DSH 技能选择器中选择 lx-skill-catalog-weight 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-skill-catalog-weight`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
