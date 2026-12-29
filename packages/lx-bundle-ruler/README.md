# LXBundleRuler

## Plugin change report

Compare installed plugin versions and enabled states with a baseline you save. Save the current list before an upgrade. Compare afterwards to find unexpected changes.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-bundle-ruler-0.4.1.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxbundles help`. The result panel opens above the composer. Choose **Compare**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxbundles en` and `/lxbundles zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxbundles check
```

- `/lxbundles save` — Save current versions
- `/lxbundles clear` — Clear baseline

Save replaces the previous baseline for this DSH profile. Clear deletes the baseline. This plugin neither installs nor rolls back other plugins. Non-semantic versions are marked changed without guessing a direction.

Copy report copies the current result only when selected.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. A saved baseline contains only package names, versions and enabled flags. Clear it before uninstalling if you do not wish to keep it.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-bundle-ruler` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 插件升级前后核对

保存当前插件名、版本和启用状态，经明确操作与现况比对。升级前保存当前版本，升级后核对新增、移除、降级和启用变化。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-bundle-ruler-0.4.1.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxbundles help`。输入框上方会显示面板。点击「核对」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxbundles zh-CN` 或 `/lxbundles en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxbundles check
```

- `/lxbundles save` — 保存当前版本
- `/lxbundles clear` — 清除基线

保存会替换当前配置的旧基线，清除会删除基线。不会安装、更新或回滚其他插件。非标准版本只报告变化，不猜测升降方向。

仅在点击「复制报告」时写入当前结果。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。基线只含包名、版本和启用状态。如不需保留，请先清除再卸载。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-bundle-ruler`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
