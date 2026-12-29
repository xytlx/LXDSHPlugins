# LXJoinRowBudget

## Join size preview

Predict inner, left, right and full join sizes before combining two tables. Enter both headers exactly. Review repeated keys by row number before starting a large join.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-join-row-budget-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxjoin help`. The result panel opens above the composer. Enter the requested input and choose **Estimate rows**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxjoin en` and `/lxjoin zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxjoin estimate orders.csv | items.csv | id | order_id
```

CSV or TSV with headers, up to 2 MiB each. Exact text equality. Empty keys never match.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Look up L and R in the original tables. The header counts as record 1. Check many-to-many keys before choosing the join.

The agent can also use `lx_join_row_budget` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-join-row-budget` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 双表关联行数预演

预估两张分隔表按指定列关联后的行数、未匹配数和多对多膨胀，标出影响最大的行。输入两侧准确的列名。正式关联前，按记录号复核重复键。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-join-row-budget-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxjoin help`。输入框上方会显示面板。按提示填写参数后点击「预估行数」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxjoin zh-CN` 或 `/lxjoin en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxjoin estimate orders.csv | items.csv | id | order_id
```

带表头的 CSV 或 TSV，每份最多 2 MiB。按原文相等匹配，空键不匹配。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

用 L 与 R 对照左右原表。表头记为第 1 条，先核对多对多键，再确定关联方式。

助手也可以调用 `lx_join_row_budget`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-join-row-budget`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
