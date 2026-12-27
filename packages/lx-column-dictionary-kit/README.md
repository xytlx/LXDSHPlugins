# LXColumnDictionaryKit

## Column dictionary kit

Generate a reusable column dictionary and find records that violate it. Copy data to a UTF-8 dictionary.json file. Add | dictionary.json after the next table to validate its columns and values.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-column-dictionary-kit-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcolumns help`. The result panel opens above the composer. Enter the requested input and choose **Build or check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcolumns en` and `/lxcolumns zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxcolumns inspect sample.csv
```

CSV or TSV up to 2 MiB, 100 columns. Inferred types require review. Leading zeroes are retained as identifiers.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The JSON fields are name, kind, nullable and optional identifier width. Allowed kinds are text, boolean, integer, number and identifier. Only empty fields count as null.
In the DSH skill chooser, select lx-column-dictionary-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

The agent can also use `lx_column_dictionary_kit` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-column-dictionary-kit` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 数据字典编制包

提供数据交接技能，按列归纳空值、类型和前导零，生成可复用的字段规范并定位后续批次的例外行。将「复制数据」的结果保存为 UTF-8 dictionary.json。下次在表名后追加 | dictionary.json 验证结构与字段值。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-column-dictionary-kit-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcolumns help`。输入框上方会显示面板。按提示填写参数后点击「编制或验证」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcolumns zh-CN` 或 `/lxcolumns en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxcolumns inspect sample.csv
```

CSV 或 TSV 限 2 MiB、100 列。推断类型需复核，前导零视为标识特征。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

JSON 字段为 name、kind、nullable 以及可选的标识宽度 width。类型使用 text、boolean、integer、number、identifier，仅空字段算空值。
在 DSH 技能选择器中选择 lx-column-dictionary-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

助手也可以调用 `lx_column_dictionary_kit`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-column-dictionary-kit`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
