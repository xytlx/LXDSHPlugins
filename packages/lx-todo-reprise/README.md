# LXTodoReprise

## Unfinished task changes

Compare the two latest task lists to find missing, reopened and still-active tasks. Read the old and new row numbers without copying task contents into the report.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-todo-reprise-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxtodos help`. The result panel opens above the composer. Choose **Compare lists**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxtodos en` and `/lxtodos zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxtodos compare
```

Only the last 2,048 events in this session, excluding an inherited prefix. Matches identical task text, preferring unchanged states. An edited task can look removed and newly added. Repeated text is flagged. Checks up to 2,000 items per snapshot and 4,096 characters per item.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-todo-reprise` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 待办断点比对

比较最近两次待办快照，定位消失、重开、停滞和重复的任务序号。查看前后序号。报告中不重复列出待办正文。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-todo-reprise-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxtodos help`。输入框上方会显示面板。点击「比对清单」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxtodos zh-CN` 或 `/lxtodos en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxtodos compare
```

限本会话最近 2,048 条事件，排除分支继承记录。按完全相同的待办内容匹配，优先对应状态未变项。改名可能表现为先删后加，同文条目会标明。每份快照最多 2,000 项，每项最多 4,096 个字符。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-todo-reprise`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
