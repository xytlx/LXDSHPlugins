# LXAcceptanceLinks

## Acceptance traceability

Trace each requirement to test evidence and isolate missing, failed or skipped coverage. Use an id column in the first table. Use id, requirement and status in the second. Status is pass, fail or skip.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-acceptance-links-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxaccept help`. The result panel opens above the composer. Enter the requested input and choose **Trace coverage**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxaccept en` and `/lxaccept zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxaccept trace requirements.csv | cases.csv
```

Two CSV or TSV files of up to 1 MiB each. Repeated identifiers require review before counting coverage.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

For requirement R1, add a case such as T1,R1,pass. Every uniquely linked case must pass before a requirement is counted as covered.
In the DSH skill chooser, select lx-acceptance-links to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

The agent can also use `lx_acceptance_links` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-acceptance-links` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 验收用例追溯包

提供需求到测试的追溯技能，配套检查验收表的孤立需求、无主用例与缺失结果。首表含 id 列，次表含 id、requirement 和 status 列。状态使用 pass、fail、skip。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-acceptance-links-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxaccept help`。输入框上方会显示面板。按提示填写参数后点击「核对覆盖」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxaccept zh-CN` 或 `/lxaccept en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxaccept trace requirements.csv | cases.csv
```

两份 CSV 或 TSV，各限 1 MiB。重复编号需先复核，不能合并计为覆盖。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

需求 R1 的用例可写作 T1,R1,pass。只有唯一关联的用例全部通过，才能计入覆盖。
在 DSH 技能选择器中选择 lx-acceptance-links 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

助手也可以调用 `lx_acceptance_links`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-acceptance-links`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
