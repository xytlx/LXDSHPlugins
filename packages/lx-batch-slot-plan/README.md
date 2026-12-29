# LXBatchSlotPlan

## Parallel batch planner

Plan parallel work while keeping jobs with a shared resource apart. Use id, minutes and resource columns. Leave resource empty for independent jobs. Earlier rows take priority on ties.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-batch-slot-plan-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxslots help`. The result panel opens above the composer. Enter the requested input and choose **Plan lanes**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxslots en` and `/lxslots zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxslots plan jobs.tsv | 3
```

CSV or TSV up to 512 KiB and 500 jobs, 1–32 lanes. Greedy estimate with no dependency graph or execution.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Use id,minutes,resource. Each positive duration is in minutes. For example render,20,gpu and verify,5,gpu cannot overlap.

The agent can also use `lx_batch_slot_plan` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-batch-slot-plan` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 并行批次排程

根据清单中的时长和互斥资源安排并发批次，列出各通道顺序、峰值与估计完成时间。使用 id、minutes、resource 三列。互不依赖的任务将资源留空。同等条件按原行优先。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-batch-slot-plan-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxslots help`。输入框上方会显示面板。按提示填写参数后点击「编排通道」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxslots zh-CN` 或 `/lxslots en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxslots plan jobs.tsv | 3
```

CSV 或 TSV 上限 512 KiB、500 项，1 至 32 个通道。按贪心策略估算，不处理依赖图，不执行。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

表头使用 id,minutes,resource，时长用正整数分钟。例如 render,20,gpu 和 verify,5,gpu 不可重叠。

助手也可以调用 `lx_batch_slot_plan`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-batch-slot-plan`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
