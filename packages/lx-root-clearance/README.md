# LXRootClearance

## Install folder check

Check whether the project or DSH data folder sits inside an installation directory. Leave blank for the desktop Host or enter an absolute install folder. No files are moved.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-root-clearance-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxroots help`. The result panel opens above the composer. Enter the requested input and choose **Check**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxroots en` and `/lxroots zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxroots check "D:/Apps/Harness"
```

Compares normalized path components. Desktop executable location is a suggestion. Explicit DSH_HOME is checked when available. Junctions, filesystem aliases and updater behavior cannot be determined from paths alone.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-root-clearance` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 安装目录重叠预警

检查工作区和数据目录与安装目录的层级关系。桌面宿主可留空，或输入完整安装目录。仅核对位置，不移动文件。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-root-clearance-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxroots help`。输入框上方会显示面板。按提示填写参数后点击「检查」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxroots zh-CN` 或 `/lxroots en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxroots check "D:/Apps/Harness"
```

按规范化的路径层级核对。桌面程序位置仅为推断。可用时核对显式 DSH_HOME。路径比较无法识别所有联接、别名和实际更新行为。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-root-clearance`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
