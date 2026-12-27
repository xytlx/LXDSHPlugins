# LXOfficeTethers

## Office link dependencies

Separate missing Office parts, linked media and ordinary hyperlinks without opening any external target. Enter an Office file. Each finding points to the source part and relationship ID.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-office-tethers-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxooxml help`. The result panel opens above the composer. Enter the requested input and choose **Inspect links**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxooxml en` and `/lxooxml zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxooxml inspect report.docx
```

Up to 60,000 relationships. Validates relationship targets against the ZIP inventory. External links are counted by type, without resolving URLs or displaying target strings.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. A missing image and an external link have different remedies. Restore the missing part from a known copy, or embed external media before moving the file.

The agent can also use `lx_office_tethers` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-office-tethers` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 办公文件外链与缺件

检查 DOCX、PPTX、XLSX 内部关系，区分缺失部件、外链媒体及普通超链接。输入办公文件。按部件名和关系编号定位问题。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-office-tethers-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxooxml help`。输入框上方会显示面板。按提示填写参数后点击「检查关系」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxooxml zh-CN` 或 `/lxooxml en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxooxml inspect report.docx
```

最多 6 万条关系。按归档清单核对内部目标。外链按类型统计，不访问网址，也不输出目标字符串。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 缺件请从可靠副本恢复。若文档需要随处打开，可先用编辑器将外链媒体嵌入副本。

助手也可以调用 `lx_office_tethers`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-office-tethers`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
