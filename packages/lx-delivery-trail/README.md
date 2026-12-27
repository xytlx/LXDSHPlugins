# LXDeliveryTrail

## Presented file history

Group recorded file deliveries and flag repeated and same-name paths. See the last recorded turn for each path. Only the filename appears in the result.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-delivery-trail-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxsent help`. The result panel opens above the composer. Choose **List deliveries**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxsent en` and `/lxsent zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxsent list
```

Only the last 2,048 events in this session, excluding an inherited prefix. Uses presented-file events, up to 5,000 entries. Compares recorded paths after normalizing slashes, without opening them. It cannot prove a download, a current file version or actual file identity. Long labels may be shortened.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-delivery-trail` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 交付文件回溯

按宿主交付事件整理最近文件、重复交付次数和同名异路径提示。查看每条路径最近的交付回合，报告中只显示文件名。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-delivery-trail-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxsent help`。输入框上方会显示面板。点击「查看交付」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxsent zh-CN` 或 `/lxsent en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxsent list
```

限本会话最近 2,048 条事件，排除分支继承记录。读取文件呈交事件，最多 5,000 项。统一斜杠后按记录路径归并，不打开文件。不能证明下载成功、文件版本或文件实际身份。过长名称可能缩略。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-delivery-trail`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
