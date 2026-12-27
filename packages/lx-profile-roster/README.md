# LXProfileRoster

## Profile selection audit

Compare plugin selections, duplicate entries and relative order in sanitized profile copies. Enter one or two package.json copies from a profile. Separate two paths with |.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-profile-roster-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxprofile help`. The result panel opens above the composer. Enter the requested input and choose **Compare profiles**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxprofile en` and `/lxprofile zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxprofile compare profile-before.json | profile-now.json
```

At most 1 MiB of UTF-8 JSON per file, 3,000 selections and 5,000 dependency names. Compare relative order of common names. A missing dependency can be normal for built-in bundles. This does not inspect the live DSH configuration.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

Keep only package names and the selected order. Remove real sources and secrets. Example file.

```json
{"dependencies":{"lx-sample":"*"},"dsh":{"profile":{"bundles":["lx-sample"]}}}
```

The agent can also use `lx_profile_roster` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-profile-roster` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 配置启用清单核对

离线读取脱敏 profile 清单副本，核对启用项和依赖、重复选择及两版顺序变化。输入一份或两份已脱敏的配置清单路径。两份路径用 | 分隔。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-profile-roster-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxprofile help`。输入框上方会显示面板。按提示填写参数后点击「核对清单」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxprofile zh-CN` 或 `/lxprofile en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxprofile compare profile-before.json | profile-now.json
```

每份 UTF-8 JSON 最多 1 MiB、3,000 个选择和 5,000 个依赖名。按共同项比较相对顺序。内置包未列依赖也可能正常。本插件不读取运行中的 DSH 配置。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

只保留包名和选择顺序。把实际依赖来源替换为 `*` 并移除其他内容。上方示例可以直接另存为 `profile-before.json`，复制一份再改变顺序做比较。

助手也可以调用 `lx_profile_roster`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-profile-roster`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
