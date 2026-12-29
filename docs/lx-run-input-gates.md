# LXRunInputGates · Run prerequisite checks / 运行前置条件清单

[Download / 下载 `.tgz`](https://github.com/xytlx/LXDSHPlugins/releases/download/v0.4.1/lx-run-input-gates-0.4.1.tgz) · [Full instructions / 安装与卸载](../packages/lx-run-input-gates/README.md) · [All plugins / 全部插件](../README.md)

## English

Check local files and required text markers against a preflight manifest. Include path and marker columns. Leave the marker empty for a nonempty file check. Only use a trusted manifest.

Send `/lxprecheck help` in a local session. Replace example inputs with your own.

```text
/lxprecheck check inputs.tsv
```

![Instructions in DSH Web](screenshots/lx-run-input-gates/help-en.png)

Use path,marker as the header. Example row — report.md,Approved. An empty marker requires at least one readable byte. Unavailable files need a manual path and permission check.

An input manifest includes an empty file, a missing marker and an unavailable path. Two checks pass.

![Run prerequisite checks in DSH Web](screenshots/lx-run-input-gates/en.png)

Up to 24 entries. Marker checks read UTF-8 up to 512 KiB each. Unavailable or disallowed paths never pass. Only the language preference persists. The last panel report can be shown again in this session for up to 10 minutes.

## 简体中文

按清单核对项目内输入文件是否可读、非空以及是否包含要求的标记，输出逐项放行依据。需要 path 和 marker 列。标记留空时仅要求文件非空。只使用可信清单。

在本地会话输入 `/lxprecheck help`，点击「简体中文」。请将示例参数替换为自己的输入。

```text
/lxprecheck check inputs.tsv
```

![插件用法](screenshots/lx-run-input-gates/help-zh-CN.png)

表头使用 path,marker。样例行可写作 report.md,Approved。标记为空时至少要能读取一个字节。不可用的文件需复核路径与权限。

清单中有空文件、缺少标记和不可用路径。另有两项检查通过。

![运行前置条件清单实装效果](screenshots/lx-run-input-gates/zh-CN.png)

最多 24 项，标记检查每份最多读取 512 KiB UTF-8 文本。不可用或不允许的路径一律不通过。仅保存语言偏好。本会话可在 10 分钟内重新显示上次报告。

Windows · DSH Web 0.4.0-rc.1 · Synthetic local samples / 合成本地样例
