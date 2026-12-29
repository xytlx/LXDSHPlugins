# LXSlideConcordance

## Slide layout comparison

Compare explicit shape positions, sizes and text styles between two PowerPoint files. Enter two .pptx paths separated by |. Compare slides by display order and shapes by ID.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-slide-concordance-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxslides help`. The result panel opens above the composer. Enter the requested input and choose **Compare**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxslides en` and `/lxslides zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxslides check reference.pptx | draft.pptx
```

Up to 20 MiB, 2,500 ZIP entries, 120 slides and 24 MiB of selected XML per file. Local ZIP parts only. Compares explicit transforms, font sizes, faces and color references in conventional OOXML slides. Recreated IDs can appear as additions or removals. No rendering, text comparison, theme resolution, animations, external links or embedded object execution. Unsupported packages fail closed.

Copy report copies the current result only when selected.

The agent can also use `lx_slides_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-slide-concordance` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 幻灯片版式差异核查

对照两份演示文稿的可读版式属性，按页和形状报告变化。用 | 分隔两份 .pptx。按演示顺序对齐页码，按形状 ID 核对变化。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-slide-concordance-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxslides help`。输入框上方会显示面板。按提示填写参数后点击「对照」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxslides zh-CN` 或 `/lxslides en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxslides check reference.pptx | draft.pptx
```

每份上限 20 MiB、2500 个 ZIP 条目、120 页和 24 MiB 选定 XML。只读包内指定部件。比较常规 OOXML 页中的显式位置、尺寸、字号、字体和颜色引用。重建形状 ID 可能显示为新增或移除。不渲染、不比较正文、不展开主题、不处理动画或访问外部链接、不执行嵌入对象。不支持的格式会拒绝检查。

仅在点击「复制报告」时写入当前结果。

助手也可以调用 `lx_slides_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-slide-concordance`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
