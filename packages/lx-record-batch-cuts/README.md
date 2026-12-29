# LXRecordBatchCuts

## JSONL batch boundaries

Find byte-exact batches in UTF-8 JSON Lines and isolate unusable records. Each range includes the original line endings. Resume from the exclusive end byte of the previous range.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-record-batch-cuts-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxbatches help`. The result panel opens above the composer. Enter the requested input and choose **Plan batches**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxbatches en` and `/lxbatches zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxbatches split records.jsonl | 65536
```

Up to 8 MiB and 50,000 lines. Offsets start at zero. No output files are written.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

For [12,30), read 18 bytes from offset 12. Isolated ranges must be reviewed separately. Split long inputs into smaller complete-record pieces when the report is shortened.

The agent can also use `lx_record_batch_cuts` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-record-batch-cuts` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · JSONL 按字节分批

按 UTF-8 原始字节数给出完整记录的分批区间，单列空行、错误 JSON 和超限行。范围包含原始换行符。下批可从上批不包含的结束字节开始。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-record-batch-cuts-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxbatches help`。输入框上方会显示面板。按提示填写参数后点击「计算分批」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxbatches zh-CN` 或 `/lxbatches en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxbatches split records.jsonl | 65536
```

最多 8 MiB、5 万行。字节偏移从零开始，不写出文件。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

例如 [12,30) 表示从第 12 字节偏移开始读取 18 字节。隔离区单独复核，若结果过多请按完整记录拆小输入。

助手也可以调用 `lx_record_batch_cuts`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-record-batch-cuts`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
