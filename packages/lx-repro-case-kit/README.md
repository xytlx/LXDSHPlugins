# LXReproCaseKit

## Reproduction brief kit

Separate intermittent results from one-factor differences in reproduction trials. Use a result column with pass or fail and one column per condition. Repeat matched conditions. Do not include a unique run ID.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-repro-case-kit-0.4.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxrepro help`. The result panel opens above the composer. Enter the requested input and choose **Group trials**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxrepro en` and `/lxrepro zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxrepro compare runs.tsv
```

CSV or TSV up to 512 KiB, 400 trials and 12 conditions. Observed differences cannot establish a cause.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Example header and rows in CSV order — version,os,result then v1,win,pass and v2,win,fail. The first record is the header.
In the DSH skill chooser, select lx-repro-case-kit to request the companion workflow. This optional action can send context to your configured model. The local check works independently.

The agent can also use `lx_repro_case_kit` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-repro-case-kit` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 问题复现材料包

提供故障复现技能，按环境条件比较多次测试，定位相同条件下结果不一的记录与仅改变单项的对照组。用 result 列记录 pass 或 fail，每个条件单独一列。相同条件多次记录，不要加入唯一试验编号。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-repro-case-kit-0.4.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxrepro help`。输入框上方会显示面板。按提示填写参数后点击「归组试验」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxrepro zh-CN` 或 `/lxrepro en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxrepro compare runs.tsv
```

CSV 或 TSV 限 512 KiB、400 次试验和 12 个条件。观察到的差异不能确立因果。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

CSV 示例的表头为 version,os,result，接下来两行可填 v1,win,pass 和 v2,win,fail。表头记为第 1 条。
在 DSH 技能选择器中选择 lx-repro-case-kit 可调用随附流程。此可选操作可能把上下文发送给配置的模型。本地检查可独立使用。

助手也可以调用 `lx_repro_case_kit`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-repro-case-kit`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
