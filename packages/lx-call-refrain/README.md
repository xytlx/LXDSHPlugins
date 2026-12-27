# LXCallRefrain

## Repeated tool sequences

Find repeated tool-name sequences within a single turn and count failed or missing results. Inspect the shortest repeating pattern and follow its first event. Arguments remain private.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-call-refrain-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcycles help`. The result panel opens above the composer. Choose **Find repeats**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcycles en` and `/lxcycles zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxcycles find
```

Only the last 2,048 events in this session, excluding an inherited prefix. Looks for three or more consecutive repetitions of one to twelve names in a turn. Chooses the shortest pattern and skips overlapping runs. Different arguments can explain the same pattern. It never blocks a tool or infers a deadlock.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-call-refrain` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 重复工具序列定位

在同一回合识别连续重复的工具名称序列，列出周期、重复轮数和失败数。查看最短重复序列及起始事件，不展示工具参数。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-call-refrain-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcycles help`。输入框上方会显示面板。点击「查重复」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcycles zh-CN` 或 `/lxcycles en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxcycles find
```

限本会话最近 2,048 条事件，排除分支继承记录。在同一回合寻找由 1 到 12 个工具名组成且连续出现至少三轮的序列。优先最短周期，跳过重叠段。参数不同可能造成正常重复。不阻止调用，不认定死循环。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-call-refrain`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
