# LXStartWindowClashes

## Schedule overlaps

Estimate peak concurrency for the next start of each active schedule. Enter an assumed duration in minutes. Compare the overlapping groups by task number and UTC start.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-start-window-clashes-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxoverlaps help`. The result panel opens above the composer. Enter the requested input and choose **Find overlaps**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxoverlaps en` and `/lxoverlaps zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxoverlaps check 30
```

1 to 1,440 minutes and up to 5,000 visible schedules. Touching endpoints do not overlap. Assumes no delayed execution.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Numbers refer to the current list order. A group may form a chain. Only the peak counts simultaneous starts within the occupancy window.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-start-window-clashes` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 任务启动冲突预警

读取宿主活动计划的下一次启动时间，按自选占用时长计算冲突组和并发峰值，不读取提示正文用于展示。输入假设占用分钟数，按任务序号和 UTC 开始时间复核冲突组。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-start-window-clashes-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxoverlaps help`。输入框上方会显示面板。按提示填写参数后点击「查找冲突」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxoverlaps zh-CN` 或 `/lxoverlaps en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxoverlaps check 30
```

1 至 1,440 分钟，最多 5,000 个可见计划。相接端点不算重叠，未计入延迟执行。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

编号按当前列表顺序。冲突组可能形成链条，峰值才代表占用时段内同时运行的最大数量。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-start-window-clashes`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
