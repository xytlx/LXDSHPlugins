# LXCacheTurnpoints

## Cache hit drops

Locate the steepest cache-read ratio drop between adjacent replies on the same model route. Read the turn and event of each before-and-after pair. The change is in percentage points.

### Try it in DSH Web

1. On Windows with DSH **0.3.0-rc.5** or **0.4.0-rc.1**, keep the downloaded `lx-cache-turnpoints-0.3.0.tgz` intact. In Plugins, install it as a third-party package using its absolute path. Enable it and restart the profile if requested.
2. In a local project, send `/lxcacheturn help`. The result panel opens above the composer. Choose **Find drops**.
3. Use **English** or **简体中文** in the panel. The command equivalents are `/lxcacheturn en` and `/lxcacheturn zh-CN`. The first run uses English. If the preference cannot be saved it lasts until reload.

Example command. No input needed.

```text
/lxcacheturn locate
```

Only the last 2,048 own events. Divide cache reads by total input including fresh input and cache writes. A reported total minus output can supply the denominator. Incomplete data or different routes break a pair. A drop does not identify its cause.

Copy report writes only the displayed report to your clipboard when you choose it. Use Help and Back to result without rerunning the check. Use the sample only with suitable local inputs.

The plugin makes no independent network calls. DSH can keep command results in session history. Tool results may enter model context. Avoid sensitive inputs. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

If the check fails, review the input, permissions and size limits, then try again. Disable and uninstall `lx-cache-turnpoints` from Plugins to remove it. Restart if requested. Local settings and previous conversation history may remain.

## 简体中文 · 缓存命中突降定位

对相同模型相邻的有效输入用量记录计算缓存比例变化，标出最大降幅及发生轮次。对照变化前后的回合与事件编号。差值单位为百分点。

### 安装与使用

1. 适用于 Windows 的 DSH Web **0.3.0-rc.5** 和 **0.4.0-rc.1**。保留原始 `lx-cache-turnpoints-0.3.0.tgz`。在插件页用绝对路径安装第三方插件并启用，按提示重启。
2. 打开本地项目，发送 `/lxcacheturn help`。输入框上方会显示面板。点击「定位下降」。
3. 首次启动为英文。点击「简体中文」或「English」手动切换，也可以发送 `/lxcacheturn zh-CN` 或 `/lxcacheturn en`。偏好保存在当前配置，保存失败时只在本次启用期间生效。

示例命令无需参数。

```text
/lxcacheturn locate
```

仅核对本会话最近 2,048 条自身事件。分母为未缓存输入、缓存读写合计，也可由已报总量减输出得到。缺少可靠计数或切换路由时中止比较。下降不代表已知原因。

点「复制报告」才会将当前报告写入剪贴板。「帮助」和「返回结果」不会重复执行。示例需要相应本地数据。

插件不独立联网。DSH 可保存命令记录，助手调用工具时结果可能进入模型上下文，请避开敏感内容。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

检查失败时核对输入、权限与大小限制后重试。移除时请在插件页停用并卸载 `lx-cache-turnpoints`，按提示重启。之前的本机偏好与会话记录可能保留。

[MIT license](LICENSE) · Independent community plugin / 独立社区插件
