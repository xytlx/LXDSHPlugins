# LXBundleEnvelope

## Plugin archive inspection

Inspect a local plugin archive for missing DSH entries and declared build or install scripts. Use a local copy. The check inspects headers and package.json without extracting files to disk.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-bundle-envelope-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxarchive help`. The result panel opens above the composer. Enter the requested input and choose **Inspect archive**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxarchive en` and `/lxarchive zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. Replace the sample with your own input.

```text
/lxarchive inspect extension.tgz
```

For standard npm USTAR archives up to 8 MiB compressed and 24 MiB expanded. Up to 2,400 entries and a 256 KiB manifest. Rejects links, special headers, unsafe or duplicate paths. Checks simple exports and the declared patch only. It cannot assess dependency behavior, the patch contents, signatures or compatibility.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The agent can also use `lx_bundle_envelope` with one string field, `input`. This uses the active Host tool pipeline. Use trusted local projects and relative paths only. Links, parent traversal, remote execution targets and unverifiable file versions are refused. This is not protection against all concurrent replacements or hard links.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-bundle-envelope` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 插件归档预检

不解包到磁盘，核对本地 tgz 的清单、补丁、客户端入口及构建脚本声明。请使用项目内副本。只查归档头和 package.json，不把被检包解压到磁盘。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-bundle-envelope-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxarchive help`。输入框上方会显示面板。按提示填写参数后点击「检查归档」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxarchive zh-CN` 或 `/lxarchive en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令中的参数请换成自己的输入。

```text
/lxarchive inspect extension.tgz
```

支持标准 npm USTAR 包，压缩后最多 8 MiB，展开最多 24 MiB、2,400 项，清单最大 256 KiB。拒绝链接、特殊头、越界及重复路径。核对常用导出与声明补丁，不检查依赖行为、补丁语义、签名或兼容性。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

助手也可以调用 `lx_bundle_envelope`，参数 `input` 为字符串。通过宿主工具权限管线，只使用可信本地项目和相对路径。拒绝链接、上级目录、远端主机和元数据无法核实的文件。不能排除全部并发替换或硬链接别名。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-bundle-envelope`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
