# LXOutputMargin

## Output headroom

Estimate whether a planned reply fits the remaining context and an output cap. Enter a token target. Optionally add the window and output cap separated by |.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-output-margin-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxroom help`. The result panel opens above the composer. Enter the requested input and choose **Estimate**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxroom en` and `/lxroom zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxroom plan 4096 | 32000 | 8192
```

Enter 1–999,999,999 for each value. Manual values take priority. Otherwise uses the last matching route metadata and request cap. The DSH meter is an estimate. Later tools, reasoning and adapter defaults may reduce the space available. No route changes.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-output-margin` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 回复长度余量

按当前估计占用、上下文窗口、模型上限和目标长度计算回复余量与所需腾空量。输入目标 token 数。可在后面用 | 分隔，补充窗口大小和单次输出上限。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-output-margin-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxroom help`。输入框上方会显示面板。按提示填写参数后点击「估算余量」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxroom zh-CN` 或 `/lxroom en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxroom plan 4096 | 32000 | 8192
```

每项取 1 至 999,999,999。优先使用手填值，缺项时参考与当前路由一致的最近记录。DSH 计量为估算，后续工具、推理和适配器默认设置都可能影响可用空间。不改变路由。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-output-margin`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
