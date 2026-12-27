# LXSuiteOutcomeDiff

## Test run comparison

Compare JUnit outcomes by suite, class and case and review regressions before rerunning tests. Export one JUnit XML report per run. Use the status filter to separate new failures, recoveries, skips and missing cases.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-suite-outcome-diff-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxtestdiff help`. The result panel opens above the composer. Enter the requested input and choose **Compare tests**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxtestdiff en` and `/lxtestdiff zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxtestdiff compare before.xml | after.xml
```

Each XML up to 2 MiB. Standard testcase elements only. Duplicate keys stay ambiguous. Failure details are hidden.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Expand a row to compare previous and current states. A disappearing case is not a pass. Duplicate identities are excluded from the transition count.
Select a row for details. Filters affect visible rows only. Copy report includes the full displayed report. Copy rows exports the filtered rows as plain text.

The agent can also use `lx_suite_outcome_diff` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-suite-outcome-diff` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 测试回归看板

对照两次 JUnit XML，区分新增失败、已恢复、持续失败、跳过及消失的用例，按套件和状态筛查。每次运行导出一份 JUnit XML。按状态筛选新增失败、恢复、跳过及消失的用例。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-suite-outcome-diff-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxtestdiff help`。输入框上方会显示面板。按提示填写参数后点击「比较结果」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxtestdiff zh-CN` 或 `/lxtestdiff en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxtestdiff compare before.xml | after.xml
```

每份 XML 限 2 MiB。仅处理常见 testcase 元素。重复键单列，隐藏失败正文。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

展开条目对比前后状态。用例消失不等于通过。重复标识单列，不计入状态转换。
点击条目查看明细。筛选只改变当前可见行。「复制报告」包含整个展示报告，「复制筛选结果」只复制筛选出的数据行。

助手也可以调用 `lx_suite_outcome_diff`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-suite-outcome-diff`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
