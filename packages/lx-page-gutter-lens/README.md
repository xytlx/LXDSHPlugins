# LXPageGutterLens

## Word page geometry

Check DOCX page geometry by section and find invalid paper sizes, margins and usable regions. Enter a Word document to compare explicit section settings in millimetres.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-page-gutter-lens-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxpagesize help`. The result panel opens above the composer. Enter the requested input and choose **Inspect pages**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxpagesize en` and `/lxpagesize zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxpagesize inspect handout.docx
```

Up to 500 sections. Uses standard twip values, margins and binding. Inherited values are reported as unknown. Rendering and printer limits are outside the check.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. Review each flagged section in Page Setup. A change may be intentional.

The agent can also use `lx_page_gutter_lens` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-page-gutter-lens` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · Word 页面尺寸体检

按节核对 DOCX 显式纸张尺寸、方向和页边距，标出零尺寸、缺失设置及可用区域异常。输入 Word 文档，逐节核对明确设置的尺寸，单位为毫米。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-page-gutter-lens-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxpagesize help`。输入框上方会显示面板。按提示填写参数后点击「检查页面」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxpagesize zh-CN` 或 `/lxpagesize en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxpagesize inspect handout.docx
```

最多 500 节。按标准缇值、页边距和装订线核算，继承设置标为未知。不模拟排版引擎或打印机边界。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 请到页面设置中核实所标记的节，有些尺寸变化属于有意排版。

助手也可以调用 `lx_page_gutter_lens`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-page-gutter-lens`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
