# LXTableIntake

## Table intake check

Find malformed CSV and TSV records, header issues and formula-like cells before importing. Use a UTF-8 CSV or TSV file. Reported line numbers include quoted line breaks.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-table-intake-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxtable help`. The result panel opens above the composer. Enter the requested input and choose **Check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxtable en` and `/lxtable zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxtable check observations.csv
```

Up to 2 MiB and 100,000 records. Delimiter is inferred from the first record, with .tsv as a hint. Assumes a header, double quotes and doubled quotes for escapes. Counts possible formulas for manual review, excludes signed decimal numbers and never evaluates content. Only locations and counts are shown.

Copy report copies the current result only when selected.

The agent can also use `lx_table_check` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-table-intake` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 表格导入体检

检查 CSV、TSV 的表头、引号、坏行、空值和高风险公式单元格。输入 UTF-8 的 CSV 或 TSV 路径。按原文件行号定位，计入引号内换行。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-table-intake-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxtable help`。输入框上方会显示面板。按提示填写参数后点击「检查」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxtable zh-CN` 或 `/lxtable en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxtable check observations.csv
```

最多 2 MiB、10 万条记录。按首条记录推测逗号、制表符或分号，参考 .tsv 后缀。首行为表头，双引号包裹字段，连续两个双引号表示转义。疑似公式供人工核查，排除带符号的常规十进制数，不执行内容。仅展示位置与计数。

仅在点击「复制报告」时写入当前结果。

助手也可以调用 `lx_table_check`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-table-intake`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
