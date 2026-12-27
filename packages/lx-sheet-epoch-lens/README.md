# LXSheetEpochLens

## Spreadsheet date system

Show both Excel date systems side by side for cells with calendar formats in an XLSX workbook. Enter a workbook to see its date base and the alternative interpretation of numeric date cells.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-sheet-epoch-lens-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxdates help`. The result panel opens above the composer. Enter the requested input and choose **Check dates**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxdates en` and `/lxdates zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxdates inspect lab.xlsx
```

Up to 256 sheets and 400,000 cells. Looks for direct calendar styles and common year or day formats, excluding time-only values. Displays whole seconds. No date conversion is saved.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Standard unencrypted files up to 20 MiB with up to 2,500 ZIP members. XML parts up to 4 MiB each, 24 MiB read in total. No extraction. S1 is the first sheet in workbook order. Quoted dates, conditional formats and formulas without numeric caches need a separate check.

The agent can also use `lx_sheet_epoch_lens` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-sheet-epoch-lens` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 表格日期基准核验

识别工作簿 1900 或 1904 日期基准，对显式日期样式的数值列出两套解释。输入工作簿，对照日期基准和同一序号在另一种基准下的含义。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-sheet-epoch-lens-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxdates help`。输入框上方会显示面板。按提示填写参数后点击「核对日期」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxdates zh-CN` 或 `/lxdates en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxdates inspect lab.xlsx
```

最多 256 张表、40 万个单元格。识别直接日期样式与常见年、日格式，排除纯时间。显示到秒，不保存任何日期转换。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

仅限 20 MiB 以内、最多 2,500 个归档成员的标准未加密文档。每个 XML 部件最多 4 MiB，累计读取 24 MiB。不解压到磁盘。 S1 表示工作簿顺序中的第一张表。文本日期、条件格式及没有数值缓存的公式需另行核对。

助手也可以调用 `lx_sheet_epoch_lens`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-sheet-epoch-lens`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
