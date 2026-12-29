# LXImageEviction

## Offloaded image locator

Trace recorded image offloads to the original event, turn and image index. Read the one-based image number before deciding which image to attach again.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-image-eviction-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxoffload help`. The result panel opens above the composer. Choose **Trace images**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxoffload en` and `/lxoffload zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxoffload locate
```

Only the last 2,048 events in this session, excluding an inherited prefix. Checks up to 30,000 image references. An event outside the sample has an unknown turn. No image bytes are opened or restored. This is a history report, not a live check of provider access.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-image-eviction` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 历史图片卸载定位

关联图片卸载事件与原消息序号，按轮次和图片序号给出需复核的位置。按从 1 开始的图片序号核对，再决定是否需要重新附图。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-image-eviction-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxoffload help`。输入框上方会显示面板。点击「定位图片」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxoffload zh-CN` 或 `/lxoffload en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxoffload locate
```

限本会话最近 2,048 条事件，排除分支继承记录。核对最多 30,000 条图片引用。范围之外的事件标为回合未知。不打开或恢复图片字节，不能据历史记录断言服务商当前可见性。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-image-eviction`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
